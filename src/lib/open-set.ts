import type { Attempt, OpenSet, SetAnswer } from "./progress";
import { latestAttempts } from "./stats";

type Q = { id: string; topic: string; answer: number };

/**
 * Display order of the options. The first time they appear as written. On a
 * repeat they are shuffled, and the right one always moves from `last`, so
 * remembering "it was C" does not help.
 */
export function shuffled(answer: number, last: number[], random = Math.random): number[] {
  const from = last.indexOf(answer);
  const order = [...last];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order[from] === answer) {
    const to = (from + 1 + Math.floor(random() * (order.length - 1))) % order.length;
    [order[from], order[to]] = [order[to], order[from]];
  }
  return order;
}

const AS_WRITTEN = [0, 1, 2, 3];

/** A set of these questions. Those already seen get shuffled options. */
export function newSet(
  questions: Q[],
  label: string,
  attempts: Attempt[],
  { answers = [], previous, id }: { answers?: SetAnswer[]; previous?: OpenSet; id?: string } = {},
): OpenSet {
  const seen = new Set(attempts.map((a) => a.q));
  const set: OpenSet = {
    id: id ?? Math.random().toString(36).slice(2, 10),
    label,
    startedAt: Date.now(),
    questions: questions.map((q) => {
      const last = previous?.questions.find((p) => p.id === q.id)?.order ?? AS_WRITTEN;
      return { id: q.id, topic: q.topic, order: seen.has(q.id) ? shuffled(q.answer, last) : last };
    }),
    answers,
    index: 0,
    picked: null,
    finalMs: null,
    elapsed: 0,
  };
  return { ...set, index: nextOpen(set) };
}

/** The first question without an answer, or the length of the set when it is finished. */
export function nextOpen(set: Pick<OpenSet, "questions" | "answers">) {
  const done = new Set(set.answers.map((a) => a.q));
  const i = set.questions.findIndex((q) => !done.has(q.id));
  return i < 0 ? set.questions.length : i;
}

/** The whole level with earlier answers filled in. Starts over once everything has been seen. */
export function resumeSet(questions: Q[], label: string, attempts: Attempt[]): OpenSet {
  const latest = latestAttempts(attempts);
  const answers = questions.flatMap((q): SetAnswer[] => {
    const a = latest.get(q.id);
    return a ? [{ q: q.id, picked: null, result: a.result, ms: a.ms, earlier: true }] : [];
  });
  return newSet(questions, label, attempts, { answers: answers.length < questions.length ? answers : [] });
}

/** For a weak level: missed questions first, then new ones. Everything if there are neither. */
export function focusSet(questions: Q[], label: string, attempts: Attempt[]): OpenSet {
  const latest = latestAttempts(attempts);
  const missed = questions.filter((q) => latest.has(q.id) && latest.get(q.id)!.result !== "right");
  const fresh = questions.filter((q) => !latest.has(q.id));
  const pick = [...missed, ...fresh];
  return newSet(pick.length ? pick : questions, label, attempts);
}
