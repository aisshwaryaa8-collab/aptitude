import type { Attempt } from "./progress";
import { isAiSlug } from "./ai/names";
import type { Level } from "./types";

/** Practice targets chosen for this site. They are not any company's limits. */
export const TARGET_MS: Record<Level, number> = { easy: 45_000, medium: 75_000, hard: 120_000 };

export const WEAK = { minAnswers: 5, accuracy: 0.6, pace: 1.5, window: 20 };

/** The light version of a topic that the browser needs. */
export type CatalogueTopic = {
  slug: string;
  title: string;
  questions: { id: string; level: Level }[];
};

const LEVEL_ORDER: Level[] = ["easy", "medium", "hard"];

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export type Summary = { answered: number; right: number; accuracy: number; avgMs: number; pace: number };

/** Skipped questions have no answer, so they count towards neither accuracy nor speed. */
export function summarise(attempts: Pick<Attempt, "result" | "ms" | "level">[]): Summary | null {
  const answered = attempts.filter((a) => a.result !== "skipped");
  if (!answered.length) return null;
  const right = answered.filter((a) => a.result === "right").length;
  return {
    answered: answered.length,
    right,
    accuracy: right / answered.length,
    avgMs: mean(answered.map((a) => a.ms)),
    pace: median(answered.map((a) => a.ms / TARGET_MS[a.level])),
  };
}

export type TopicStats = Summary & {
  topic: CatalogueTopic;
  /** Different questions answered at least once. */
  done: number;
  lowAccuracy: boolean;
  slow: boolean;
  weak: boolean;
};

export function topicStats(topic: CatalogueTopic, attempts: Attempt[]): TopicStats | null {
  const mine = attempts.filter((a) => a.topic === topic.slug && a.result !== "skipped");
  // Recent answers only, so a topic stops being weak once you improve.
  const s = summarise(mine.slice(-WEAK.window));
  if (!s) return null;
  const enough = s.answered >= WEAK.minAnswers;
  const lowAccuracy = enough && s.accuracy < WEAK.accuracy;
  const slow = enough && s.pace > WEAK.pace;
  const ids = new Set(topic.questions.map((q) => q.id));
  const done = new Set(mine.map((a) => a.q).filter((q) => ids.has(q))).size;
  return { ...s, topic, done, lowAccuracy, slow, weak: lowAccuracy || slow };
}

export const allTopicStats = (topics: CatalogueTopic[], attempts: Attempt[]) =>
  topics.map((t) => topicStats(t, attempts)).filter((s) => s !== null);

/** Weakest first. */
export const weakTopics = (topics: CatalogueTopic[], attempts: Attempt[]) =>
  allTopicStats(topics, attempts)
    .filter((s) => s.weak)
    .sort((a, b) => a.accuracy - b.accuracy || b.pace - a.pace);

/** The level to practise in a weak topic: the one with the lowest accuracy, then the slowest. */
export function weakestLevel(slug: string, attempts: Attempt[]): Level {
  const mine = attempts.filter((a) => a.topic === slug);
  const levels = LEVEL_ORDER.map((level) => ({ level, s: summarise(mine.filter((a) => a.level === level)) }))
    .flatMap(({ level, s }) => (s ? [{ level, s }] : []))
    .sort((a, b) => a.s.accuracy - b.s.accuracy || b.s.pace - a.s.pace);
  return levels[0]?.level ?? "easy";
}

export function latestAttempts(attempts: Attempt[]) {
  const latest = new Map<string, Attempt>();
  for (const a of attempts) latest.set(a.q, a);
  return latest;
}

/** Questions whose latest attempt was wrong or skipped, longest-waiting first. */
export function retryList(topics: CatalogueTopic[], attempts: Attempt[]): Attempt[] {
  const known = new Set(topics.flatMap((t) => t.questions.map((q) => q.id)));
  return [...latestAttempts(attempts).values()]
    .filter((a) => known.has(a.q) && a.result !== "right")
    .sort((a, b) => a.at - b.at);
}

/** `done` were answered at least once, `skipped` were only ever skipped. */
export function levelDone(topic: CatalogueTopic, level: Level, attempts: Attempt[]) {
  const seen = new Set(attempts.map((a) => a.q));
  const answered = new Set(attempts.filter((a) => a.result !== "skipped").map((a) => a.q));
  const questions = topic.questions.filter((q) => q.level === level);
  const done = questions.filter((q) => answered.has(q.id)).length;
  return { done, skipped: questions.filter((q) => seen.has(q.id)).length - done, total: questions.length };
}

export type NextUp = { topic: CatalogueTopic; level: Level; position: number; total: number };

/**
 * The one rule for what comes next in a topic, used everywhere: the first
 * question not seen yet. Skipped ones count as seen; they wait in the retry list.
 */
export function nextInTopic(topic: CatalogueTopic, attempts: Attempt[]): NextUp | null {
  const seen = new Set(attempts.map((a) => a.q));
  for (const level of LEVEL_ORDER) {
    const questions = topic.questions.filter((q) => q.level === level);
    const i = questions.findIndex((q) => !seen.has(q.id));
    if (i >= 0) return { topic, level, position: i + 1, total: questions.length };
  }
  return null;
}

/** Where "Continue" goes: the latest topic first, then the following ones. Null when all are seen. */
export function nextUp(topics: CatalogueTopic[], attempts: Attempt[]): NextUp | null {
  const last = attempts.findLast((a) => topics.some((t) => t.slug === a.topic));
  const start = Math.max(0, topics.findIndex((t) => t.slug === last?.topic));
  for (const topic of [...topics.slice(start), ...topics.slice(0, start)]) {
    const next = nextInTopic(topic, attempts);
    if (next) return next;
  }
  return null;
}

export const topicHref = (slug: string) => (isAiSlug(slug) ? `/ai/${slug}` : `/topics/${slug}`);

/** `continue` picks up unseen questions, `focus` starts with the missed ones. */
export const practiceHref = (slug: string, level: Level, mode?: "continue" | "focus") =>
  `${topicHref(slug)}/practice/${level}${mode ? `?${mode}=1` : ""}`;

/** The previous result on exactly these questions, or null if any was never tried before. */
export function previousResult(ids: string[], attempts: Attempt[], before: number) {
  const latest = latestAttempts(attempts.filter((a) => a.at < before));
  const mine = ids.flatMap((id) => latest.get(id) ?? []);
  if (mine.length < ids.length) return null;
  return { right: mine.filter((a) => a.result === "right").length, summary: summarise(mine) };
}

export const percent = (x: number) => `${Math.round(x * 100)}%`;

/** 48000 -> "48s", 92000 -> "1m 32s" */
export function duration(ms: number) {
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
}

/** 72000 -> "1:12" */
export function clock(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
