import "server-only";
import { createHmac, randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { cookies, headers } from "next/headers";
import { AiError, gemini, withBackup, type AiErrorKind } from "./gemini";
import type { Models } from "./check";
import { createTables, release, reserve, used, type Scope, type Sql, type TopicError } from "./store";

/** The only file that reads the Gemini key and the database address. */
const setting = (name: string) => process.env[name]?.trim() || undefined;
const count = (name: string, fallback: number) => {
  const n = Number(setting(name) ?? fallback);
  return Number.isInteger(n) && n >= 0 ? n : fallback;
};

export const LIMITS = {
  visitor: count("AI_DAILY_PER_VISITOR", 5),
  network: count("AI_DAILY_PER_NETWORK", 30),
  site: count("AI_DAILY_SITE", 40),
};

export function models(key: string): Models {
  const model = (role: "WRITE" | "CHECK", usual: string, spare: string) => {
    const main = gemini(key, setting(`AI_MODEL_${role}`) ?? usual);
    const backup = setting(`AI_MODEL_${role}_BACKUP`) ?? spare;
    return backup === "off" ? main : withBackup(main, gemini(key, backup));
  };
  // The four models must all differ, or the second check stops being independent.
  return { write: model("WRITE", "gemini-4-hydrogen", "gemini-3-flash-preview"), check: model("CHECK", "gemini-3.8-flash", "gemini-3.5-flash-lite") };
}

let ready: Promise<Sql> | undefined;

/** The database with its tables in place. Throws when it is missing or unreachable. */
export function database(): Promise<Sql> {
  const url = setting("DATABASE_URL");
  if (!url) return Promise.reject(new Error("No database"));
  ready ??= (async () => {
    const sql = neon(url) as unknown as Sql;
    // Two servers starting together can collide here; the second try finds the tables.
    await createTables(sql).catch(() => createTables(sql));
    return sql;
  })();
  ready.catch(() => (ready = undefined));
  return ready;
}

/** Logs what failed without any text from the error, which could hold a question or a secret. */
export const logFailure = (where: string, e: unknown) =>
  console.error(`[ai] ${where}: ${e instanceof AiError ? e.message : e instanceof Error ? e.name : "unknown error"}`);

// ---------- Who is asking ----------

// Google resets its free limits at midnight Pacific time, so ours follow the same day.
const pacific = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Los_Angeles", hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
});

export function today(now = new Date()) {
  const p = Object.fromEntries(pacific.formatToParts(now).map((x) => [x.type, x.value]));
  const passed = Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second);
  return { day: `${p.year}-${p.month}-${p.day}`, resetsAt: new Date(now.getTime() + (86_400 - passed) * 1000).toISOString() };
}

const COOKIE = "visitor";

/** Address and visitor id are stored only as a hash that changes every day. */
async function scopes(day: string, create: boolean): Promise<Scope[]> {
  const hash = (kind: string, value: string) =>
    `${kind}:${createHmac("sha256", setting("DATABASE_URL") ?? "").update(`${day}:${kind}:${value}`).digest("base64url").slice(0, 27)}`;
  const jar = await cookies();
  let id = jar.get(COOKIE)?.value;
  if (!id || !/^[0-9a-f-]{36}$/.test(id)) {
    id = randomUUID();
    if (create)
      jar.set(COOKIE, id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 2 * 86_400, path: "/api/ai" });
  }
  // Vercel sets this header itself, so visitors can't fake it there.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const network = ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip; // One IPv6 household shares the first half.
  return [
    { name: "visitor", key: hash("visitor", id), limit: LIMITS.visitor },
    { name: "network", key: hash("network", network), limit: LIMITS.network },
    { name: "site", key: "site", limit: LIMITS.site },
  ];
}

export type Refusal = { code: string; message: string; status: number; resetsAt?: string };

export type Access =
  | { ok: true; key: string; own: boolean; refund: () => Promise<void> }
  | ({ ok: false } & Refusal);

const OWN_KEY = /^[\w.-]{20,200}$/;

/** Decides whose key pays for a request, and counts it when it is the site's. */
export async function access(request: Request): Promise<Access> {
  const own = request.headers.get("x-gemini-key")?.trim();
  if (own) {
    if (!OWN_KEY.test(own)) return { ok: false, ...explain("key", true) };
    return { ok: true, key: own, own: true, refund: async () => {} };
  }
  const key = setting("GEMINI_API_KEY");
  if (!key) return { ok: false, ...OFF };
  const { day, resetsAt } = today();
  try {
    const sql = await database();
    const mine = await scopes(day, true);
    const full = await reserve(sql, day, mine);
    if (full) {
      const message = {
        visitor: `You’ve used your ${LIMITS.visitor} AI requests for today.`,
        network: "Your network has used its AI requests for today. A college or hostel often shares one.",
        site: "The site has used all its AI requests for today.",
      }[full.name];
      return { ok: false, code: "limit", message, status: 429, resetsAt };
    }
    // The site count stays: Google may have counted the call even if it failed.
    const back = mine.filter((s) => s.name !== "site").map((s) => s.key);
    return { ok: true, key, own: false, refund: () => release(sql, day, back).catch((e) => logFailure("refund", e)) };
  } catch (e) {
    // Without the database the limit can't be checked, and an unlimited key would soon be used up.
    logFailure("limits", e);
    return { ok: false, ...NO_DATABASE };
  }
}

export async function remaining() {
  const { day, resetsAt } = today();
  const base = { limit: LIMITS.visitor, resetsAt };
  if (!setting("GEMINI_API_KEY")) return { ...base, available: false, left: 0 };
  try {
    const sql = await database();
    const counts = await Promise.all((await scopes(day, false)).map(async (s) => s.limit - (await used(sql, day, s.key))));
    return { ...base, available: true, left: Math.max(0, Math.min(...counts)) };
  } catch (e) {
    logFailure("status", e);
    return { ...base, available: false, left: 0 };
  }
}

// ---------- What to tell people ----------

export const OFF: Refusal = { code: "off", status: 503, message: "AI isn’t switched on for this site right now." };
export const NO_DATABASE: Refusal = { code: "database", status: 503, message: "The AI part of the site can’t reach its database. Try again in a minute." };

export function explain(kind: AiErrorKind, own: boolean): Refusal {
  const free = own ? "" : " This didn’t use up one of your requests.";
  const say = (status: number, message: string): Refusal => ({ code: kind, status, message });
  switch (kind) {
    case "quota":
      return { ...say(429, own ? "Your Gemini key has reached Google’s free limit for today." : `The site has reached Google’s free limit for today.${free}`), resetsAt: today().resetsAt };
    case "busy":
      return say(429, `Google is limiting requests right now. Wait a minute, then try again.${free}`);
    case "key":
      return own
        ? say(400, "Google didn’t accept your Gemini key. Check that you copied all of it, or remove it.")
        : say(503, `The site’s AI key isn’t working.${free}`);
    case "blocked":
      return say(422, `Google’s safety filter stopped this one. Try wording it differently.${free}`);
    case "timeout":
      return say(504, `This took too long, so it was stopped. Try again, or try something shorter.${free}`);
    case "offline":
      return say(503, `Google’s AI isn’t responding right now. Try again in a few minutes.${free}`);
    case "bad-output":
      return say(502, `The AI’s reply couldn’t be used. Trying again often works.${free}`);
  }
}

export const refuse = ({ status, code, message, resetsAt }: Refusal) =>
  Response.json({ error: { code, message, resetsAt } }, { status, headers: { "Cache-Control": "no-store" } });

/** Why a topic wasn't made. Seen by everyone who opens it, so it never says whose key was used. */
export function explainTopic(error: TopicError): string {
  switch (error) {
    case "unsuitable":
      return "This doesn’t look like an aptitude topic that works with text-only questions. Check the spelling or try another name.";
    case "quota":
      return "Google’s free limit for today was reached before this topic was finished.";
    case "key":
      return "Google didn’t accept the Gemini key that was used.";
    case "bad-output":
      return "Too few questions passed the second check, so the topic wasn’t published.";
    case "blocked":
      return "Google’s safety filter stopped this topic.";
    default:
      return "Google’s AI was busy or too slow, so this topic wasn’t finished.";
  }
}
