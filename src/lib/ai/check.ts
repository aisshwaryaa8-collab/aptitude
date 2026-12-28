import type * as z from "zod";
import { checkEquations } from "../exact/tex";
import { Fraction } from "../exact/fraction";
import { math, rich } from "../rich";
import { normalise } from "../search";
import type { Level, Question, Topic } from "../types";
import { AiError, type Ask } from "./gemini";
import * as p from "./prompts";

/** The two models. Each works without seeing the other's answer. */
export type Models = { write: Ask; check: Ask };

// ---------- Comparing answers ----------

type Final = Pick<z.infer<typeof p.Check>, "answer" | "option" | "value">;

function number(value: string | null) {
  const m = /^(-?)(\d+(?:\.(\d+))?)(?:\/(\d+))?$/.exec((value ?? "").replace(/[,\s]/g, "").replace(/^\+/, ""));
  if (!m || (m[4] && !Number(m[4]))) return null;
  const size = Fraction.of(m[2]).div(Fraction.of(m[4] ?? "1"));
  return { value: m[1] ? Fraction.of(0).sub(size) : size, decimals: m[3]?.length ?? 0, fraction: !!m[4] };
}

const label = (s: string | null) => (s ?? "").toLowerCase().replace(/^option\s*/, "").replace(/[^a-z0-9]/g, "");

/** True or false when rules can tell, null when the answers are words that need reading. */
export function sameAnswer(a: Final, b: Final): boolean | null {
  if (label(a.option) && label(b.option)) return label(a.option) === label(b.option);
  const x = number(a.value), y = number(b.value);
  if (x && y) {
    if (x.value.eq(y.value)) return true;
    // 33.33 and 33.333 are the same answer rounded differently. 33 and 33.4 are not.
    const places = Math.min(...[x, y].map((n) => (n.fraction || !n.decimals ? Infinity : n.decimals)));
    if (places === Infinity) return false;
    const gap = Math.abs(Number(x.value.n) / Number(x.value.d) - Number(y.value.n) / Number(y.value.d));
    return gap <= 0.5 * 10 ** -places * (1 + 1e-9);
  }
  // normalise() drops signs and points, so it may only confirm answers without digits.
  if (!/\d/.test(a.answer + b.answer) && normalise(a.answer) !== "" && normalise(a.answer) === normalise(b.answer)) return true;
  return a.answer.trim() === b.answer.trim() ? true : null;
}

/** True when a worked step says two different numbers are equal. */
export function hasSlip(texts: string[]) {
  try {
    return texts.some((t) => checkEquations(t).errors.length > 0);
  } catch {
    return true; // Division by zero.
  }
}

// ---------- Solve my question ----------

export type Solved =
  | { kind: "unsolvable"; problem: string | null }
  | {
      kind: "solved";
      check: "agree" | "disagree" | "missing";
      answer: string;
      /** The second check's answer, when it differs. Null if it found no answer. */
      other: string | null;
      steps: string[];
      shortcut: string | null;
      slip: boolean;
    };

const shown = (f: Final) => (f.option && label(f.option) !== label(f.answer) ? `${f.option.replace(/[().\s]+$/g, "")}, ${f.answer}` : f.answer);

export async function solve(text: string, { write, check }: Models): Promise<Solved> {
  const input = p.question(text);
  const [first, second] = await Promise.allSettled([
    write({ system: p.SOLVE, input, schema: p.Solution, thinking: "high", maxTokens: 24_000, timeoutMs: 100_000 }),
    check({ system: p.SOLVE_CHECK, input, schema: p.Check, code: true, thinking: "medium", maxTokens: 24_000, timeoutMs: 100_000 }),
  ]);
  if (first.status === "rejected") throw first.reason;
  const a = first.value;
  const b = second.status === "fulfilled" ? second.value : null;
  if (!a.solvable && !b?.solvable) return { kind: "unsolvable", problem: a.problem };
  if (a.solvable && (!a.answer.trim() || !a.steps.length)) throw new AiError("bad-output");

  const base = { kind: "solved" as const, steps: a.steps, shortcut: a.shortcut?.trim() || null, slip: hasSlip(a.steps) };
  // The first check found no answer but the second did: that is a disagreement too.
  if (!a.solvable) return { ...base, check: "disagree", answer: "No definite answer", other: shown(b!), steps: [], shortcut: null };
  if (!b) return { ...base, check: "missing", answer: shown(a), other: null };
  if (!b.solvable) return { ...base, check: "disagree", answer: shown(a), other: null };

  const same = sameAnswer(a, b) ?? (await meansTheSame(text, a.answer, b.answer, check));
  return { ...base, check: same ? "agree" : "disagree", answer: shown(a), other: same ? null : shown(b) };
}

async function meansTheSame(text: string, a: string, b: string, ask: Ask) {
  try {
    const input = `${p.question(text)}\n<first>${a}</first>\n<second>${b}</second>`;
    return (await ask({ system: p.SAME, input, schema: p.Same, thinking: "low", maxTokens: 4_000, timeoutMs: 15_000 })).same;
  } catch {
    return false; // Unsure counts as different, so the reader sees both.
  }
}

// ---------- AI topics ----------

export type DraftTopic = z.infer<typeof p.Draft>;

/** A question the two models answered differently. Shown apart, never practised. */
export type Disputed = { text: string; options: string[]; first: number; second: number | null };

export type AiTopic = { title: string; topic: Topic; disputed: Disputed[] };

const LETTERS = ["A", "B", "C", "D"];
const index = (l: string) => LETTERS.indexOf(l) as 0 | 1 | 2 | 3;
const MIN_QUESTIONS = 6;
const COMPANY =
  /\b(tcs|infosys|wipro|cognizant|accenture|capgemini|hcl|deloitte|amazon|google|microsoft|ibm|tech mahindra|zoho|nqt|amcat|elitmus|cocubes)\b|previous(ly)?[ -](asked|year)|asked in/i;

/** Options change places, so no text may call one by its letter. */
const LETTER = /\b(options?|choices?|answer is)\s*\(?[A-D]\b(?! and\b)/;

/** Repairs what models commonly get wrong in JSON with TeX. */
export const tidy = (s: string) =>
  s
    // "\times" sent with a single backslash arrives as a tab and "imes".
    .replace(/[\t\f\r\x08](?=[a-z])/g, (c) => ({ "\t": "\\t", "\f": "\\f", "\r": "\\r", "\b": "\\b" })[c]!)
    .replace(/\s+/g, " ")
    .replace(/\$\s*(?:₹|\\text\{₹\})\s*/g, "₹$")
    .trim();

function tidyAll<T>(v: T): T {
  if (typeof v === "string") return tidy(v) as T;
  if (Array.isArray(v)) return v.map(tidyAll) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidyAll(x)])) as T;
  return v;
}

const usable = (texts: string[], render: (s: string) => string = rich) => {
  try {
    return texts.every((t) => t !== "" && t.length <= 1500 && !COMPANY.test(t) && !LETTER.test(t) && render(t));
  } catch {
    return false; // Broken maths.
  }
};

/** Models tend to put the right option first, so the order is set here, before the second model sees it. */
function mix(q: DraftTopic["questions"][number], random: () => number): DraftTopic["questions"][number] {
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const move = (l: "A" | "B" | "C" | "D") => LETTERS[order.indexOf(index(l))] as typeof l;
  return { ...q, options: order.map((i) => q.options[i]), answer: move(q.answer), trap: { ...q.trap, option: move(q.trap.option) } };
}

/** Pass 1. Keeps only the parts that display properly. */
export async function writeTopic(name: string, write: Ask, random = Math.random): Promise<DraftTopic | null> {
  const draft = tidyAll(
    await write({
      system: p.DRAFT,
      input: `Topic name: ${JSON.stringify(name)}`,
      schema: p.Draft,
      thinking: "medium",
      maxTokens: 48_000,
      timeoutMs: 165_000,
    }),
  );
  if (!draft.suitable) return null;
  const plain = (s: string) => !s.includes("$");
  const names = new Set<string>();
  const heading = (s: string) => plain(s) && s.length <= 90 && !names.has(s) && !!names.add(s);
  const kept: DraftTopic = {
    ...draft,
    concept: draft.concept.filter((c) => c.body.length > 0 && usable([c.title, ...c.body]) && heading(c.title)),
    formulas: draft.formulas.filter((f) => usable([f.name, f.note]) && usable([f.tex], (t) => math(t, true)) && heading(f.name)),
    shortcuts: draft.shortcuts.filter(
      (s) => usable([s.name, s.how, s.example, s.limits]) && !hasSlip([s.how, s.example]) && heading(s.name),
    ),
    traps: draft.traps.filter((t) => usable([t.mistake, t.fix])),
    questions: draft.questions.filter(
      (q) =>
        q.options.length === 4 &&
        new Set(q.options.map((o) => o.replace(/[\s$]/g, "").toLowerCase())).size === 4 &&
        q.steps.length > 0 &&
        usable([q.text, ...q.options, ...q.steps, q.fastest]) &&
        !hasSlip([...q.steps, q.fastest]),
    ).map((q) => mix(q, random)),
  };
  if (!usable([kept.title, kept.summary]) || !plain(kept.title) || kept.title.length > 60) throw new AiError("bad-output");
  if (!kept.concept.length || kept.questions.length < MIN_QUESTIONS) throw new AiError("bad-output");
  return kept;
}

/** Pass 2: the other model answers every question without seeing the answers, steps or lesson. */
export async function checkTopic(slug: string, draft: DraftTopic, check: Ask): Promise<AiTopic> {
  const paper = draft.questions
    .map((q, i) => `${i + 1}. ${q.text}\n${q.options.map((o, k) => `${LETTERS[k]}) ${o}`).join("\n")}`)
    .join("\n\n");
  const { answers } = await check({
    system: p.ANSWERS_CHECK,
    input: `<questions>\n${paper}\n</questions>`,
    schema: p.Answers,
    code: true,
    thinking: "medium",
    maxTokens: 48_000,
    timeoutMs: 110_000,
  });

  const questions: Question[] = [];
  const disputed: Disputed[] = [];
  const count: Record<Level, number> = { easy: 0, medium: 0, hard: 0 };
  const headings = [...draft.concept.map((c) => c.title), ...draft.formulas.map((f) => f.name), ...draft.shortcuts.map((s) => s.name)];
  draft.questions.forEach((q, i) => {
    const mine = answers.filter((a) => a.number === i + 1);
    if (mine.length !== 1) return; // Never checked, so never shown.
    const answer = index(q.answer);
    if (mine[0].answer !== q.answer) {
      const second = LETTERS.indexOf(mine[0].answer);
      disputed.push({ text: q.text, options: q.options, first: answer, second: second < 0 ? null : second });
      return;
    }
    const trap = { option: index(q.trap.option), text: q.trap.text };
    questions.push({
      id: `${slug}-${q.level[0]}${++count[q.level]}`,
      level: q.level,
      text: q.text,
      options: q.options as Question["options"],
      answer,
      steps: q.steps,
      fastest: q.fastest,
      trap: trap.option !== answer && usable([trap.text]) ? trap : undefined,
      lesson: headings.includes(q.lesson) ? q.lesson : headings[0],
    });
  });
  if (questions.length < MIN_QUESTIONS) throw new AiError("bad-output");

  const { title, summary, concept, formulas, shortcuts, traps, example } = draft;
  const goodExample =
    example.steps.length > 0 && usable([example.question, ...example.steps, example.answer]) && !hasSlip(example.steps) && !example.answer.includes("$");
  return {
    title,
    topic: { slug, summary, concept, examples: goodExample ? [example] : [], formulas, shortcuts, traps, questions },
    disputed,
  };
}

/** For answers that must be shown whatever the model wrote: falls back to plain text. */
export function richOrPlain(text: string) {
  const s = tidy(text);
  try {
    return rich(s);
  } catch {
    return rich(s.replace(/\$/g, ""));
  }
}

