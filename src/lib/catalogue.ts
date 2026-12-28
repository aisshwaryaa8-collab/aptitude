import { readyTopics } from "@content/index";
import { rich } from "./rich";
import type { CatalogueTopic } from "./stats";
import type { Level } from "./types";

/** Server only: imports every topic and KaTeX. */
export const catalogue: CatalogueTopic[] = readyTopics.map(({ slug, title, topic }) => ({
  slug,
  title,
  questions: topic.questions.map(({ id, level }) => ({ id, level })),
}));

/** A question with its text already turned into HTML. */
export type PracticeQuestion = {
  id: string;
  topic: string;
  level: Level;
  text: string;
  options: string[];
  answer: number;
  steps: string[];
  fastest: string;
  trap?: { option: number; html: string };
  /** Heading in the topic page to read after a mistake. */
  lesson: string;
};

export function practiceQuestions(slug: string): PracticeQuestion[] {
  const entry = readyTopics.find((t) => t.slug === slug);
  return (entry?.topic.questions ?? []).map((q) => ({
    id: q.id,
    topic: slug,
    level: q.level,
    text: rich(q.text),
    options: q.options.map(rich),
    answer: q.answer,
    steps: q.steps.map(rich),
    fastest: rich(q.fastest),
    trap: q.trap && { option: q.trap.option, html: rich(q.trap.text) },
    lesson: q.lesson,
  }));
}
