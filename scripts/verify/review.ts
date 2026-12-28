import { createHash } from "node:crypto";
import type { Question } from "../../src/lib/types";
import stored from "./reviews.json";

/**
 * Blind reviews of verbal questions: another model chose an answer without
 * seeing ours. Changing a word changes the fingerprint, so it needs a new review.
 */
export const reviews = stored as Record<string, { fingerprint: string; answer: number; by: string } | undefined>;

export const fingerprint = (q: Question) =>
  createHash("sha256").update(JSON.stringify([q.given ?? null, q.text, q.options])).digest("hex").slice(0, 16);
