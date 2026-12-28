/**
 * Text fields accept two bits of markup: $...$ for maths (KaTeX) and **bold**.
 * They are turned into HTML on the server by `rich()`.
 */
export type Level = "easy" | "medium" | "hard";

export type Question = {
  id: string;
  level: Level;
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
  concept: { title: string; body: string[] }[];
  examples: { question: string; steps: string[]; answer: string }[];
  formulas: { name: string; tex: string; note: string }[];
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
