/**
 * Blind review of verbal questions. Gemini sees each question without our answer,
 * with the options shuffled, and also names every other option it could defend.
 * Only new or changed questions are sent. Results go to scripts/verify/reviews.json.
 */
import { readFileSync, writeFileSync } from "node:fs";
import * as z from "zod";
import { sections } from "../content/index";
import { LEVELS } from "../src/lib/types";
import { gemini } from "../src/lib/ai/gemini";
import { fingerprint } from "./verify/review";

const file = new URL("./verify/reviews.json", import.meta.url);
const reviews = JSON.parse(readFileSync(file, "utf8"));
const key = process.env.GEMINI_API_KEY;
if (!key) throw new Error("GEMINI_API_KEY is not set");
const models = (process.env.REVIEW_MODELS || "gemini-4-hydrogen,gemini-3-flash-preview,gemini-3.5-flash-lite").split(",");

const schema = z.object({
  answers: z.array(z.object({ id: z.string(), best: z.number().int(), alsoDefensible: z.array(z.number().int()), problem: z.string() })),
});
const system = `You are an expert examiner of English for placement tests in India. Answer each multiple-choice question yourself, using standard formal English.
For each question give: id; best, the number of the best option; alsoDefensible, the numbers of any OTHER options a careful examiner could reasonably accept as equally right (usually empty); problem, one short sentence if the question is unclear, wrong or has a language mistake, otherwise an empty string.
Be strict. Do not guess what the author wanted. Read passages closely.`;

// One level of one topic at a time: small enough to answer in time, few enough for the free daily limit.
const batches = sections.find((s) => s.id === "verbal")!.topics.flatMap(({ slug, topic }) =>
  LEVELS.map(({ id }) => ({ slug: `${slug} ${id}`, todo: topic.questions.filter((q) => q.level === id && reviews[q.id]?.fingerprint !== fingerprint(q)) })),
).filter((b) => b.todo.length);

let trouble = 0;
for (const { slug, todo } of batches) {
  const orders = new Map(todo.map((q) => [q.id, [0, 1, 2, 3].map((i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1])]));
  const input = todo.map((q) => [
    `### ${q.id}`, ...(q.given?.passage ?? []), ...(q.given?.lines ?? []), `Question: ${q.text}`,
    ...orders.get(q.id)!.map((original, i) => `${i + 1}. ${q.options[original]}`),
  ].join("\n")).join("\n\n");

  let reply: z.infer<typeof schema> | undefined, by = "";
  for (by of models) {
    try {
      reply = await gemini(key, by)({ system, input, schema, thinking: "medium", maxTokens: 16000, timeoutMs: 120000 });
      break;
    } catch (e) {
      console.log(`${slug}: ${by} failed (${(e as Error).message})`);
    }
  }
  if (!reply) { trouble++; continue; }
  for (const q of todo) {
    const a = reply.answers.find((x) => x.id === q.id), order = orders.get(q.id)!;
    if (!a || !(a.best in [0, ...order])) { console.log(`${q.id}: no answer given`); trouble++; continue; }
    const answer = order[a.best - 1], others = a.alsoDefensible.map((n) => order[n - 1]).filter((n) => n !== undefined && n !== answer);
    const clean = answer === q.answer && !others.length;
    if (!clean || a.problem) console.log(`${q.id}: ${answer === q.answer ? "agrees" : `chose "${q.options[answer]}"`}${others.length ? `; also "${others.map((n) => q.options[n]).join('", "')}"` : ""}${a.problem ? `; ${a.problem}` : ""}`);
    if (!clean) trouble++;
    // -1 means no single answer, which verify rejects.
    reviews[q.id] = { fingerprint: fingerprint(q), answer: others.length ? -1 : answer, by };
  }
  console.log(`${slug}: ${todo.length} reviewed by ${by}`);
  writeFileSync(file, JSON.stringify(reviews, null, 2) + "\n");
}
console.log(trouble ? `${trouble} to look at` : "Every reviewed answer matches");
