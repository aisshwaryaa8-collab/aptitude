/** Hand-worked cases for the progress rules. Run: npm test */
import assert from "node:assert/strict";
import { mergeAttempts, parseExport, serialise, type Attempt, type Result } from "../src/lib/progress";
import * as stats from "../src/lib/stats";
import { focusSet, newSet, nextOpen, resumeSet, shuffled } from "../src/lib/open-set";
import { search } from "../src/lib/search";
import type { Level } from "../src/lib/types";

const topic = (slug: string): stats.CatalogueTopic => ({
  slug,
  title: slug,
  questions: (["easy", "medium", "hard"] as const).flatMap((level) =>
    [1, 2, 3, 4, 5].map((n) => ({ id: `${slug}-${level[0]}${n}`, level })),
  ),
});
const A = topic("a"), B = topic("b"), topics = [A, B];

const easy = [1, 2, 3, 4, 5].map((n) => ({ id: `a-e${n}`, topic: "a", answer: n % 4 }));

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
    assert.deepEqual(stats.levelDone(A, "easy", [at("a-e1", "wrong"), at("a-e1", "right"), at("a-e2", "skipped")]), { done: 1, skipped: 1, total: 5 });
  },
  "skipped questions count as seen everywhere"() {
    const log = [at("a-e1", "right"), at("a-e2", "skipped")];
    assert.equal(stats.nextInTopic(A, log)!.position, 3);
    assert.equal(stats.nextUp(topics, log)!.position, 3);
  },
  "continuing fills in earlier answers and asks only unseen questions"() {
    const s = resumeSet(easy, "Easy", [at("a-e1", "right"), at("a-e2", "skipped"), at("a-e4", "wrong")]);
    assert.deepEqual([s.questions.length, s.answers.length, s.index], [5, 3, 2]);
    const later = { ...s, answers: [...s.answers, { q: "a-e3", picked: 0, result: "right" as const, ms: 1 }] };
    assert.equal(nextOpen(later), 4);
  },
  "continuing a finished level starts it over"() {
    const s = resumeSet(easy, "Easy", easy.map((q) => at(q.id, "right")));
    assert.deepEqual([s.answers.length, s.index], [0, 0]);
  },
  "practising a weak level starts with the missed questions"() {
    const s = focusSet(easy, "Easy", [at("a-e1", "right"), at("a-e4", "wrong"), at("a-e2", "right"), at("a-e3", "right")]);
    assert.deepEqual(s.questions.map((q) => q.id), ["a-e4", "a-e5"]);
    assert.equal(focusSet(easy, "Easy", easy.map((q) => at(q.id, "right"))).questions.length, 5);
  },
  "options keep their order at first and move on every repeat"() {
    assert.deepEqual(newSet(easy, "Easy", []).questions[0].order, [0, 1, 2, 3]);
    let last = [0, 1, 2, 3];
    for (let i = 0; i < 2000; i++) {
      const answer = i % 4, next = shuffled(answer, last);
      assert.deepEqual([...next].sort(), [0, 1, 2, 3]);
      assert.notEqual(next.indexOf(answer), last.indexOf(answer));
      last = next;
    }
  },
  "last time needs every question to have been tried"() {
    const log = [at("a-e1", "right", 20), at("a-e2", "wrong", 40)];
    const now = clock + 1;
    assert.equal(stats.previousResult(["a-e1", "a-e2", "a-e3"], log, now), null);
    const p = stats.previousResult(["a-e1", "a-e2"], [...log, at("a-e2", "right", 5)], now)!;
    assert.deepEqual([p.right, p.summary!.avgMs], [1, 30_000]);
  },
  "search forgives spelling only when nothing matches exactly"() {
    const names = ["Percentages percent maths", "Permutations & Combinations maths", "Time & Work maths", "Blood Relations logic"];
    const find = (q: string) => search(names, q, (x) => x).map((x) => x.split(" ")[0]);
    assert.deepEqual(find("percentges"), ["Percentages"]);
    assert.deepEqual(find("per"), ["Percentages", "Permutations"]);
    assert.deepEqual(find("maths").length, 3);
    assert.deepEqual(find("tme work"), []); // Short words must be exact.
    assert.deepEqual(find("blod relation"), ["Blood"]);
    assert.deepEqual(find("zebra"), []);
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
