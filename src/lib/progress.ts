import type { CatalogueTopic } from "./stats";
import type { Level } from "./types";

/**
 * The only file that reads or writes progress. Pages use `useProgress()` and the
 * functions below, never localStorage.
 *
 * Progress is an append-only list of attempts, each with its own id. Merging two
 * lists is therefore a union by id, which is what import does now and what
 * syncing between devices can do later.
 */
export type Result = "right" | "wrong" | "skipped";

export type Attempt = {
  id: string;
  /** Question id. */
  q: string;
  topic: string;
  level: Level;
  result: Result;
  /** Time spent on the question. */
  ms: number;
  /** When it was answered, in milliseconds since 1970. */
  at: number;
};

export type Progress = {
  attempts: Attempt[];
  /** AI topics practised here. The built-in ones are part of the site, so they are not kept. */
  topics: CatalogueTopic[];
  showTimer: boolean;
  /** False when the browser refuses to store anything, e.g. storage is full or blocked. */
  saved: boolean;
};

const KEY = "aptitude.progress";
const APP = "aptitude";
const VERSION = 1;
const MAX_MS = 10 * 60 * 1000;
export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string" && v.length > 0 && v.length <= 100;

function toAttempt(v: unknown): Attempt | null {
  if (!isObject(v)) return null;
  const { id, q, topic, level, result, ms, at } = v;
  if (!isText(id) || !isText(q) || !isText(topic)) return null;
  if (level !== "easy" && level !== "medium" && level !== "hard") return null;
  if (result !== "right" && result !== "wrong" && result !== "skipped") return null;
  if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return null;
  if (typeof at !== "number" || !Number.isFinite(at) || at <= 0) return null;
  return { id, q, topic, level, result, ms: Math.min(ms, MAX_MS), at };
}

function toTopic(v: unknown): CatalogueTopic | null {
  if (!isObject(v) || !isText(v.slug) || !/^ai-[a-z0-9-]+$/.test(v.slug) || !isText(v.title) || !Array.isArray(v.questions)) return null;
  const questions = v.questions.slice(0, 50).flatMap((q) =>
    isObject(q) && isText(q.id) && (q.level === "easy" || q.level === "medium" || q.level === "hard") ? [{ id: q.id, level: q.level as Level }] : [],
  );
  return questions.length ? { slug: v.slug, title: v.title, questions } : null;
}
const toTopics = (v: unknown) => (Array.isArray(v) ? v.map(toTopic).filter((x) => x !== null) : []);

export const mergeTopics = (a: CatalogueTopic[], b: CatalogueTopic[]) => [
  ...a,
  ...b.filter((x, i) => ![...a, ...b.slice(0, i)].some((y) => y.slug === x.slug)),
];

export function mergeAttempts(a: Attempt[], b: Attempt[]): Attempt[] {
  const byId = new Map(a.map((x) => [x.id, x]));
  for (const x of b) if (!byId.has(x.id)) byId.set(x.id, x);
  return [...byId.values()].sort((x, y) => x.at - y.at || (x.id < y.id ? -1 : 1));
}

export function serialise(attempts: Attempt[], topics: CatalogueTopic[] = [], now = Date.now()): string {
  return JSON.stringify({ app: APP, version: VERSION, exportedAt: new Date(now).toISOString(), topics, attempts }, null, 1);
}

export type ParseResult = { ok: true; attempts: Attempt[]; topics: CatalogueTopic[]; unreadable: number } | { ok: false; error: string };

export function parseExport(text: string): ParseResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, error: "This file can’t be read. Choose the .json file you got from Export progress." };
  }
  if (!isObject(data) || data.app !== APP || !Array.isArray(data.attempts))
    return { ok: false, error: "This isn’t an Aptitude progress file. Choose the .json file you got from Export progress." };
  if (data.version !== VERSION)
    return { ok: false, error: "This file came from a different version of the site, so it can’t be imported here." };
  const attempts = data.attempts.map(toAttempt).filter((x) => x !== null);
  if (data.attempts.length > 0 && attempts.length === 0)
    return { ok: false, error: "The answers in this file are damaged, so nothing was imported." };
  return { ok: true, attempts, topics: toTopics(data.topics), unreadable: data.attempts.length - attempts.length };
}

// ---------- Browser store ----------

const EMPTY: Progress = { attempts: [], topics: [], showTimer: true, saved: true };
let current: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  let raw: string | null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return { ...(current ?? EMPTY), saved: false };
  }
  if (raw === null) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (isObject(data) && data.version === VERSION && Array.isArray(data.attempts))
      return {
        attempts: data.attempts.map(toAttempt).filter((x) => x !== null),
        topics: toTopics(data.topics),
        showTimer: data.showTimer !== false,
        saved: true,
      };
  } catch {
    // Falls through: keep the unreadable copy instead of overwriting it.
  }
  try {
    localStorage.setItem(`${KEY}.unreadable`, raw);
  } catch {}
  return EMPTY;
}

function update(change: (p: Progress) => Partial<Progress>) {
  // Read again first, so an answer given in another tab is never lost.
  const latest = current && !current.saved ? current : read();
  const next = { ...latest, ...change(latest) };
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, showTimer: next.showTimer, topics: next.topics, attempts: next.attempts }));
    next.saved = true;
  } catch {
    next.saved = false; // Still usable until the page closes.
  }
  current = next;
  listeners.forEach((l) => l());
}

export function getProgress(): Progress {
  return (current ??= read());
}

export function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    current = read();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function recordAttempt(a: Omit<Attempt, "id" | "at">) {
  const at = Date.now();
  const id = `${at.toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  update((p) => ({ attempts: [...p.attempts, { ...a, ms: Math.min(Math.round(a.ms), MAX_MS), id, at }] }));
}

/** Keeps the outline of an AI topic, so progress and the retry list know its name and questions. */
export function rememberTopic(topic: CatalogueTopic) {
  if (getProgress().topics.some((t) => t.slug === topic.slug)) return;
  update((p) => ({ topics: mergeTopics(p.topics, [topic]) }));
}

export function setShowTimer(showTimer: boolean) {
  update(() => ({ showTimer }));
}

export const exportProgress = () => serialise(getProgress().attempts, getProgress().topics);

// ---------- The set being practised ----------

export type SetAnswer = {
  q: string;
  /** Index of the chosen option as written, before shuffling. Null if skipped or not known. */
  picked: number | null;
  result: Result;
  ms: number;
  /** Answered in an earlier visit, not in this set. */
  earlier?: true;
};

export type OpenSet = {
  id: string;
  label: string;
  startedAt: number;
  /** `order` lists the options as shown, by their written index. */
  questions: { id: string; topic: string; order: number[] }[];
  answers: SetAnswer[];
  index: number;
  picked: number | null;
  /** Set once the current question is checked. */
  finalMs: number | null;
  /** Time already spent on the current question. */
  elapsed: number;
};

/** Kept for this tab only, so refreshing or going back returns to the same place. */
export function saveSet(set: OpenSet) {
  try {
    sessionStorage.setItem(`${APP}.set.${set.id}`, JSON.stringify(set));
  } catch {} // Practice still works; only the place is lost on refresh.
}

export function loadSet(id: string | null): OpenSet | null {
  if (!id) return null;
  try {
    const set = JSON.parse(sessionStorage.getItem(`${APP}.set.${id}`) ?? "null");
    return isObject(set) && Array.isArray(set.questions) && Array.isArray(set.answers) ? (set as OpenSet) : null;
  } catch {
    return null;
  }
}

/** Adds the file's answers to what is already here. Nothing is replaced or removed. */
export function importProgress(text: string): { ok: true; added: number; already: number; unreadable: number } | { ok: false; error: string } {
  const parsed = parseExport(text);
  if (!parsed.ok) return parsed;
  let added = 0;
  update((p) => {
    const attempts = mergeAttempts(p.attempts, parsed.attempts);
    added = attempts.length - p.attempts.length;
    return { attempts, topics: mergeTopics(p.topics, parsed.topics) };
  });
  return { ok: true, added, already: parsed.attempts.length - added, unreadable: parsed.unreadable };
}
