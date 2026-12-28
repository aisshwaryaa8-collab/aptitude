/**
 * Text fields accept two bits of markup: $...$ for maths (KaTeX) and **bold**.
 * They are turned into HTML on the server by `rich()`.
 */
export type Level = "easy" | "medium" | "hard";

/** What a question gives before it asks: a passage, clues, a table or code. */
export type Given = {
  passage?: string[];
  lines?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  /** Shown exactly as written, with no markup. */
  code?: string;
};

export type Question = {
  id: string;
  level: Level;
  given?: Given;
  text: string;
  options: [string, string, string, string];
  /** Index into `options`. */
  answer: 0 | 1 | 2 | 3;
  steps: string[];
  /** Quickest reliable method under exam conditions. */
  fastest: string;
  /** Why one tempting wrong option is wrong. `option` is its index. */
  trap?: { option: 0 | 1 | 2 | 3; text: string };
  /** Heading of the concept, formula or shortcut to read after a mistake. */
  lesson: string;
};

export type Topic = {
  slug: string;
  summary: string;
  concept: { title: string; body: string[]; code?: string }[];
  examples: { given?: Given; question: string; steps: string[]; answer: string }[];
  /** `tex` for a formula, `rule` for a rule in words. */
  formulas: { name: string; tex?: string; rule?: string; note: string }[];
  table?: { title: string; note: string; rows: [string, string][] };
  shortcuts: { name: string; how: string; example: string; limits: string }[];
  traps: { mistake: string; fix: string }[];
  questions: Question[];
};

export const LEVELS: { id: Level; label: string }[] = [
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];
