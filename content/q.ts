import type { Given, Level, Question } from "@/lib/types";

const levels: Record<string, Level> = { e: "easy", m: "medium", h: "hard" };

/** One question on a few lines. The level comes from the id: `pl-e1` is easy, `pl-h1` is hard. */
export const q = (
  id: string,
  text: string,
  options: Question["options"],
  answer: Question["answer"],
  steps: string[],
  fastest: string,
  lesson: string,
  extra: { trap?: [Question["answer"], string]; given?: Given } = {},
): Question => ({
  id,
  level: levels[id.split("-")[1][0]],
  text,
  options,
  answer,
  steps,
  fastest,
  lesson,
  ...(extra.trap && { trap: { option: extra.trap[0], text: extra.trap[1] } }),
  ...(extra.given && { given: extra.given }),
});
