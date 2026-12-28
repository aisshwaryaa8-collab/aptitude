import type { AiErrorKind } from "./gemini";
import type { AiTopic, DraftTopic } from "./check";

/** Runs one parameterised query. Neon's `sql` tag, or a local Postgres in tests. */
export type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<Record<string, unknown>[]>;

/** Creates the tables on first use, so there is no setup step. */
export async function createTables(sql: Sql) {
  await sql`create table if not exists ai_topics (
    slug text primary key,
    name text not null,
    status text not null check (status in ('working', 'ready', 'failed')),
    claim uuid not null,
    started_at timestamptz not null default now(),
    title text,
    draft jsonb,
    content jsonb,
    error text
  )`;
  await sql`create table if not exists ai_usage (
    day date not null,
    scope text not null,
    used int not null,
    primary key (day, scope)
  )`;
}

// ---------- Daily limits ----------

export type Scope = { name: "visitor" | "network" | "site"; key: string; limit: number };

/** Counts one request against every scope, or none of them. Returns the scope that is full, if any. */
export async function reserve(sql: Sql, day: string, scopes: Scope[]): Promise<Scope | null> {
  const keys = scopes.map((s) => s.key);
  await sql`delete from ai_usage where day < ${day}::date - 2`;
  // Counting first and undoing if over means two requests at once can never both take the last place.
  const rows = await sql`
    insert into ai_usage (day, scope, used)
    select ${day}::date, s, 1 from unnest(${keys}::text[]) as s order by s
    on conflict (day, scope) do update set used = ai_usage.used + 1
    returning scope, used`;
  const full = scopes.find((s) => Number(rows.find((r) => r.scope === s.key)?.used) > s.limit);
  if (full) await release(sql, day, keys);
  return full ?? null;
}

export async function release(sql: Sql, day: string, keys: string[]) {
  await sql`update ai_usage set used = greatest(used - 1, 0) where day = ${day}::date and scope = any(${keys}::text[])`;
}

export async function used(sql: Sql, day: string, key: string): Promise<number> {
  const [row] = await sql`select used from ai_usage where day = ${day}::date and scope = ${key}`;
  return Number(row?.used ?? 0);
}

// ---------- Topics ----------

export type TopicError = AiErrorKind | "unsuitable" | "stalled";

export type TopicState =
  | { status: "ready"; content: AiTopic }
  | { status: "working"; checking: boolean }
  | { status: "failed"; name: string; error: TopicError };

/**
 * Takes the job of writing a topic. Only one request can hold it, so each topic
 * is generated once. Null means it is ready or someone else is on it.
 */
export async function claimTopic(sql: Sql, slug: string, name: string, claim: string): Promise<{ draft: DraftTopic | null } | null> {
  await sql`delete from ai_topics where status = 'failed' and draft is null and started_at < now() - interval '1 day'`;
  const [row] = await sql`
    insert into ai_topics (slug, name, status, claim) values (${slug}, ${name}, 'working', ${claim}::uuid)
    on conflict (slug) do update set status = 'working', claim = excluded.claim, started_at = now(), error = null
    where ai_topics.status = 'failed'
       or (ai_topics.status = 'working' and ai_topics.started_at < now() - interval '6 minutes')
    returning draft`;
  return row ? { draft: (row.draft as DraftTopic) ?? null } : null;
}

/** Gives the job back without a trace, for when a limit stops it before it starts. */
export async function dropClaim(sql: Sql, slug: string, claim: string) {
  await sql`delete from ai_topics where slug = ${slug} and claim = ${claim}::uuid and draft is null`;
  await sql`update ai_topics set status = 'failed', error = 'busy' where slug = ${slug} and claim = ${claim}::uuid`;
}

/** Keeps the unchecked draft, so a failed check can be repeated without writing the topic again. */
export async function saveDraft(sql: Sql, slug: string, claim: string, draft: DraftTopic) {
  await sql`update ai_topics set draft = ${JSON.stringify(draft)}::jsonb where slug = ${slug} and claim = ${claim}::uuid`;
}

export async function publishTopic(sql: Sql, slug: string, claim: string, content: AiTopic) {
  await sql`update ai_topics set status = 'ready', title = ${content.title}, content = ${JSON.stringify(content)}::jsonb, draft = null
    where slug = ${slug} and claim = ${claim}::uuid`;
}

export async function failTopic(sql: Sql, slug: string, claim: string, error: TopicError) {
  // A draft the check could not use is no good for another try.
  await sql`update ai_topics set status = 'failed', error = ${error}, draft = case when ${error} = 'bad-output' then null else draft end
    where slug = ${slug} and claim = ${claim}::uuid`;
}

export async function readTopic(sql: Sql, slug: string): Promise<TopicState | null> {
  const [row] = await sql`
    select name, status, content, error, draft is not null as checking, started_at < now() - interval '6 minutes' as stalled
    from ai_topics where slug = ${slug}`;
  if (!row) return null;
  if (row.status === "ready") return { status: "ready", content: row.content as AiTopic };
  if (row.status === "working" && !row.stalled) return { status: "working", checking: row.checking === true };
  return { status: "failed", name: String(row.name), error: row.status === "failed" ? (row.error as TopicError) : "stalled" };
}

export async function listTopics(sql: Sql): Promise<{ slug: string; title: string }[]> {
  const rows = await sql`select slug, title from ai_topics where status = 'ready' order by title limit 300`;
  return rows.map((r) => ({ slug: String(r.slug), title: String(r.title) }));
}
