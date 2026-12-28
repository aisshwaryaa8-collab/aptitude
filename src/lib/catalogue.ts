import { allTopics } from "@content/index";
import { givenHtml } from "./given";
import { rich } from "./rich";
import type { CatalogueTopic } from "./stats";
import type { Level, Topic } from "./types";

/** Server only: imports every topic and KaTeX. */
export const outline = (title: string, topic: Topic): CatalogueTopic => ({
  slug: topic.slug,
  title,
  questions: topic.questions.map(({ id, level }) => ({ id, level })),
});

export const catalogue: CatalogueTopic[] = allTopics.map(({ title, topic }) => outline(title, topic));

/** A question with its text already turned into HTML. */
export type PracticeQuestion = {
  id: string;
  topic: string;
  level: Level;
  given?: string;
  text: string;
  options: string[];
  answer: number;
  steps: string[];
  fastest: string;
  trap?: { option: number; html: string };
  /** Heading in the topic page to read after a mistake. */
  lesson: string;
};

export const practiceQuestions = (slug: string) => {
  const entry = allTopics.find((t) => t.slug === slug);
  return entry ? renderQuestions(entry.topic) : [];
};

export function renderQuestions(topic: Topic): PracticeQuestion[] {
  return topic.questions.map((q) => ({
    id: q.id,
    topic: topic.slug,
    level: q.level,
    given: q.given && givenHtml(q.given),
    text: rich(q.text),
    options: q.options.map(rich),
    answer: q.answer,
    steps: q.steps.map(rich),
    fastest: rich(q.fastest),
    trap: q.trap && { option: q.trap.option, html: rich(q.trap.text) },
    lesson: q.lesson,
  }));
}
