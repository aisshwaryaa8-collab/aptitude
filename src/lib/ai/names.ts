import { normalise } from "../search";

export const AI_PREFIX = "ai-";
export const isAiSlug = (slug: string) => slug.startsWith(AI_PREFIX);

const FILLER = new Set("a an and the of on in for to with by problem problems question questions topic topics aptitude concept concepts basic basics".split(" "));

/** One slug per topic, however it is typed: "Clocks", "clock problems" and "the clock" are the same. Null if there is no name in it. */
export function topicSlug(name: string): string | null {
  const words = normalise(name)
    .split(" ")
    .filter((w) => w && !FILLER.has(w))
    .map((w) => (w.length > 3 && /[^sui]s$/.test(w) ? w.slice(0, -1) : w));
  const slug = words.join("-");
  return /[a-z]{2}/.test(slug) && slug.length <= 60 ? AI_PREFIX + slug : null;
}

export const MAX_NAME = 60;
export const MAX_QUESTION = 2000;
