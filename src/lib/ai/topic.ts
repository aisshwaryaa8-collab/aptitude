import "server-only";
import { cache } from "react";
import { isAiSlug } from "./names";
import { database, logFailure } from "./server";
import { readTopic, type TopicState } from "./store";

/** One read per page view, shared by the page and its title. "offline" when the database can't be reached. */
export const loadTopic = cache(async (slug: string): Promise<TopicState | null | "offline"> => {
  if (!isAiSlug(slug)) return null;
  try {
    return await readTopic(await database(), slug);
  } catch (e) {
    logFailure("page", e);
    return "offline";
  }
});
