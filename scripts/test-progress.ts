/** Hand-worked cases for the progress rules. Run: npm test */
import assert from "node:assert/strict";
import { mergeAttempts, parseExport, serialise, type Attempt, type Result } from "../src/lib/progress";
import * as stats from "../src/lib/stats";
import type { Level } from "../src/lib/types";

const topic = (slug: string): stats.CatalogueTopic => ({
  slug,
  title: slug,
  questions: (["easy", "medium", "hard"] as const).flatMap((level) =>
    [1, 2, 3, 4, 5].map((n) => ({ id: `${slug}-${level[0]}${n}`, level })),
  ),
});
const A = topic("a"), B = topic("b"), topics = [A, B];

let clock = 1_000_000;
const levels: Record<string, Level> = { e: "easy", m: "medium", h: "hard" };
const at = (q: string, result: Result, seconds = 30): Attempt => {
  const [slug, code] = q.split("-");
  clock += 1000;
  return { id: `id${clock}`, q, topic: slug, level: levels[code[0]], result, ms: seconds * 1000, at: clock };
};

const tests: Record<string, () => void> = {
  "accuracy and average ignore skips"() {
    const s = stats.summarise([at("a-e1", "right", 20), at("a-e2", "wrong", 40), at("a-e3", "skipped", 500)])!;
    assert.deepEqual([s.answered, s.right, s.accuracy, s.avgMs], [2, 1, 0.5, 30_000]);
  },
  "only skips gives no stats"() {
    assert.equal(stats.topicStats(A, [at("a-e1", "skipped")]), null);
  },
  "four answers are too few to call a topic weak"() {
    const four = [1, 2, 3, 4].map((n) => at(`a-e${n}`, "wrong"));
    assert.equal(stats.topicStats(A, four)!.weak, false);
    assert.equal(stats.topicStats(A, [...four, at("a-e5", "wrong")])!.weak, true);
  },
  "exactly 60% is not weak, 40% is"() {
    const run = (right: number) => [1, 2, 3, 4, 5].map((n) => at(`a-e${n}`, n <= right ? "right" : "wrong"));
    assert.equal(stats.topicStats(A, run(3))!.lowAccuracy, false);
    assert.equal(stats.topicStats(A, run(2))!.lowAccuracy, true);
  },
  "slow means typical time above 1.5x target"() {
    // Easy target 45s, so the limit is 67.5s. One very long answer must not count alone.
    const run = (times: number[]) => times.map((t, i) => at(`a-e${i + 1}`, "right", t));
    assert.equal(stats.topicStats(A, run([67, 67, 67, 67, 67]))!.slow, false);
    assert.equal(stats.topicStats(A, run([68, 68, 68, 68, 68]))!.slow, true);
    assert.equal(stats.topicStats(A, run([30, 30, 30, 30, 600]))!.slow, false);
  },
  "a topic recovers after 20 better answers"() {
    const bad = Array.from({ length: 10 }, () => at("a-e1", "wrong"));
    const good = Array.from({ length: 20 }, () => at("a-e1", "right"));
    assert.equal(stats.weakTopics(topics, bad).length, 1);
    assert.equal(stats.weakTopics(topics, [...bad, ...good]).length, 0);
  },
  "weakest topic first"() {
    const mk = (s: string, right: number) => [1, 2, 3, 4, 5].map((n) => at(`${s}-e${n}`, n <= right ? "right" : "wrong"));
    assert.deepEqual(stats.weakTopics(topics, [...mk("a", 2), ...mk("b", 1)]).map((s) => s.topic.slug), ["b", "a"]);
  },
  "weakest level is the least accurate one"() {
    assert.equal(stats.weakestLevel("a", [at("a-e1", "right"), at("a-m1", "wrong"), at("a-h1", "right")]), "medium");
  },
  "retry list holds misses and skips until answered right"() {
    const log = [at("a-e1", "wrong"), at("a-e2", "skipped"), at("a-e3", "right"), at("a-e4", "wrong")];
    assert.deepEqual(stats.retryList(topics, log).map((a) => a.q), ["a-e1", "a-e2", "a-e4"]);
    log.push(at("a-e1", "right"));
    assert.deepEqual(stats.retryList(topics, log).map((a) => a.q), ["a-e2", "a-e4"]);
    log.push(at("a-e3", "wrong"));
    assert.deepEqual(stats.retryList(topics, log).map((a) => a.q), ["a-e2", "a-e4", "a-e3"]);
  },
  "questions that no longer exist are left out"() {
    assert.equal(stats.retryList(topics, [at("zz-e1", "wrong")]).length, 0);
  },
  "continue moves through levels, then topics, then stops"() {
    assert.deepEqual([stats.nextUp(topics, [])!.topic.slug, stats.nextUp(topics, [])!.position], ["a", 1]);
    const easy = [1, 2, 3, 4, 5].map((n) => at(`a-e${n}`, "right"));
    const two = stats.nextUp(topics, easy.slice(0, 2))!;
    assert.deepEqual([two.level, two.position, two.total], ["easy", 3, 5]);
    assert.equal(stats.nextUp(topics, easy)!.level, "medium");
    const allB = B.questions.map((q) => at(q.id, "right"));
    assert.equal(stats.nextUp(topics, allB)!.topic.slug, "a");
    assert.equal(stats.nextUp(topics, [...allB, ...A.questions.map((q) => at(q.id, "right"))]), null);
  },
  "level progress counts different questions"() {
    assert.deepEqual(stats.levelDone(A, "easy", [at("a-e1", "wrong"), at("a-e1", "right"), at("a-e2", "skipped")]), { done: 1, total: 5 });
  },
  "export then import gives back the same answers"() {
    const log = [at("a-e1", "wrong"), at("a-m2", "right")];
    const back = parseExport(serialise(log));
    assert.ok(back.ok);
    assert.deepEqual(back.attempts, log);
    assert.deepEqual(mergeAttempts(log, back.attempts), log);
  },
  "merging keeps both sides, in time order"() {
    const one = at("a-e1", "wrong"), two = at("a-e2", "right"), three = at("a-e1", "right");
    assert.deepEqual(mergeAttempts([one, three], [two, one]), [one, two, three]);
  },
  "bad files are refused with a reason"() {
    for (const bad of ["", "hello", "[]", "{}", '{"app":"other","version":1,"attempts":[]}', '{"app":"aptitude","version":9,"attempts":[]}', '{"app":"aptitude","version":1,"attempts":[{"id":1}]}']) {
      const r = parseExport(bad);
      assert.equal(r.ok, false, bad);
    }
  },
  "damaged answers are dropped, good ones kept"() {
    const good = at("a-e1", "right");
    const r = parseExport(JSON.stringify({ app: "aptitude", version: 1, attempts: [good, { ...good, id: "x", result: "maybe" }, { ...good, id: "y", ms: -5 }] }));
    assert.ok(r.ok);
    assert.deepEqual([r.attempts.length, r.unreadable], [1, 2]);
  },
  "times read naturally"() {
    assert.deepEqual([stats.duration(48_000), stats.duration(92_000), stats.duration(59_700), stats.clock(5_900), stats.clock(72_000)], ["48s", "1m 32s", "1m 00s", "0:05", "1:12"]);
  },
};

for (const [name, run] of Object.entries(tests)) {
  try {
    run();
  } catch (e) {
    console.error(`FAILED: ${name}\n`, e);
    process.exit(1);
  }
}
console.log(`Progress rules: ${Object.keys(tests).length} tests passed.`);
