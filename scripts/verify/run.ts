import { allTopics } from "../../content/index";
import { math, rich } from "../../src/lib/rich";
import type { Topic } from "../../src/lib/types";
import { givenHtml } from "../../src/lib/given";
import { Fraction } from "../../src/lib/exact/fraction";
import { registry } from "./registry";
import { fingerprint, reviews } from "./review";
import { checkEquations, evaluate, parseOption } from "../../src/lib/exact/tex";

const PER_LEVEL = 5;
const errors: string[] = [];
let questions = 0;
let equations = 0;

function checkText(where: string, text: string) {
  try {
    rich(text);
  } catch (e) {
    errors.push(`${where}: ${(e as Error).message}`);
  }
  const result = checkEquations(text);
  equations += result.checked;
  errors.push(...result.errors.map((e) => `${where}: wrong arithmetic in ${e}`));
}

const plain = (s: string) => s.replace(/\$|\\|,/g, "").replace(/\s+/g, " ");

function verifyTopic(topic: Topic) {
  const checks = registry[topic.slug];
  // Words can't be proved by code, so verbal answers need a matching blind review instead.
  const reviewed = allTopics.find((e) => e.slug === topic.slug)!.section.id === "verbal";
  if (!checks && !reviewed) return errors.push(`${topic.slug}: no answer checks registered`);

  topic.concept.forEach((c) => c.body.forEach((b) => checkText(`${topic.slug} concept "${c.title}"`, b)));
  topic.examples.forEach((e, i) =>
    [e.question, ...e.steps, e.answer].forEach((s) => checkText(`${topic.slug} example ${i + 1}`, s)),
  );
  topic.shortcuts.forEach((s) =>
    [s.how, s.example, s.limits].forEach((x) => checkText(`${topic.slug} shortcut "${s.name}"`, x)),
  );
  topic.traps.forEach((t) => [t.mistake, t.fix].forEach((x) => checkText(`${topic.slug} trap`, x)));
  topic.formulas.forEach((f) => {
    if (!f.tex === !f.rule) errors.push(`${topic.slug} "${f.name}": needs either tex or a rule`);
    if (f.rule) checkText(`${topic.slug} rule "${f.name}"`, f.rule);
    try {
      if (f.tex) math(f.tex, true);
    } catch (e) {
      errors.push(`${topic.slug} formula "${f.name}": ${(e as Error).message}`);
    }
  });
  topic.table?.rows.forEach(([a, b]) => {
    const x = evaluate(a), y = evaluate(b);
    if (x && y && x.eq(y)) equations++;
    else errors.push(`${topic.slug} table: ${a} is not ${b}`);
  });

  const ids = new Set<string>();
  for (const q of topic.questions) {
    questions++;
    if (ids.has(q.id)) errors.push(`${q.id}: duplicate id`);
    ids.add(q.id);

    [q.text, ...q.options, ...q.steps, q.fastest, q.trap?.text ?? ""].forEach((s) => checkText(q.id, s));
    if (q.given) {
      try {
        givenHtml(q.given);
      } catch (e) {
        errors.push(`${q.id} given: ${(e as Error).message}`);
      }
      if (q.given.table?.rows.some((row) => row.length !== q.given!.table!.head.length)) errors.push(`${q.id}: uneven table`);
    }
    if (/\boption \(?[A-D]\b/i.test([...q.steps, q.fastest, q.trap?.text].join(" "))) errors.push(`${q.id}: names an option by letter, but options are shuffled`);
    if (new Set(q.options.map((o) => plain(o).toLowerCase())).size !== 4) errors.push(`${q.id}: two options are the same`);

    const headings = [...topic.concept.map((c) => c.title), ...[...topic.formulas, ...topic.shortcuts].map((x) => x.name)];
    if (!headings.includes(q.lesson)) errors.push(`${q.id}: no lesson heading "${q.lesson}"`);
    if (q.trap?.option === q.answer) errors.push(`${q.id}: the trap points at the right answer`);
    if (q.trap && plain(q.options[q.trap.option]).length <= 24 && !plain(q.trap.text).toLowerCase().includes(plain(q.options[q.trap.option]).toLowerCase()))
      errors.push(`${q.id}: the trap does not mention its own option`);

    if (reviewed) {
      const review = reviews[q.id];
      if (review?.fingerprint !== fingerprint(q)) errors.push(`${q.id}: not reviewed in its current wording. Run: npm run review`);
      else if (review.answer !== q.answer) errors.push(`${q.id}: the blind review chose "${q.options[review.answer] ?? "no single answer"}"`);
      continue;
    }
    const check = checks?.[q.id];
    if (!check) {
      errors.push(`${q.id}: no independent check`);
      continue;
    }
    let truth: Fraction | string;
    try {
      const found = check();
      truth = typeof found === "number" ? Fraction.of(found) : found;
    } catch (e) {
      errors.push(`${q.id}: ${(e as Error).message}`);
      continue;
    }

    if (typeof truth === "string") {
      // An answer in words, or one like "3 : 4" or "2 hours 24 minutes".
      if (plain(q.options[q.answer]) !== plain(truth)) errors.push(`${q.id}: stored answer is "${q.options[q.answer]}" but code finds "${truth}"`);
      if (!plain(q.steps.join(" ")).toLowerCase().includes(plain(truth).toLowerCase())) errors.push(`${q.id}: steps never reach "${truth}"`);
      continue;
    }

    const options = q.options.map(parseOption);
    if (options.some((o) => o === null)) {
      errors.push(`${q.id}: an option could not be read as a number`);
      continue;
    }
    const values = options.map((o) => o!.value);
    if (new Set(options.map((o) => o!.unit)).size !== 1) errors.push(`${q.id}: options use different units`);
    if (values.some((v, i) => values.findIndex((w) => w.eq(v)) !== i)) errors.push(`${q.id}: two options are equal`);
    const correct = values.flatMap((v, i) => (v.eq(truth) ? [i] : []));
    if (correct.length !== 1 || correct[0] !== q.answer) {
      errors.push(`${q.id}: stored answer is "${q.options[q.answer]}" but code finds ${truth}`);
    }

    const answer = plain(q.options[q.answer]);
    const bare = answer.replace(/^₹|%$| ?[a-z/ ]+$/gi, "");
    if (!plain(q.steps.join(" ")).includes(bare)) errors.push(`${q.id}: steps never reach the answer`);
    if (!plain(q.fastest).includes(bare)) errors.push(`${q.id}: fastest method never reaches the answer`);
  }

  for (const id of Object.keys(checks ?? {})) if (!ids.has(id)) errors.push(`${id}: check has no question`);
  for (const level of ["easy", "medium", "hard"]) {
    const n = topic.questions.filter((q) => q.level === level).length;
    const places = new Set(topic.questions.filter((q) => q.level === level).map((q) => q.answer));
    if (places.size < 3) errors.push(`${topic.slug}: ${level} answers sit in only ${places.size} positions`);
    if (n !== PER_LEVEL) errors.push(`${topic.slug}: ${n} ${level} questions, expected ${PER_LEVEL}`);
  }
}

allTopics.forEach((e) => {
  if (e.topic.slug !== e.slug) errors.push(`${e.slug}: topic file says "${e.topic.slug}"`);
  verifyTopic(e.topic);
});
const every = allTopics.flatMap((e) => e.topic.questions.map((q) => q.id));
every.forEach((id, i) => every.indexOf(id) !== i && errors.push(`${id}: used in two topics`));
const byReview = allTopics.filter((e) => e.section.id === "verbal").flatMap((e) => e.topic.questions).length;

if (errors.length) {
  console.error(`\nVerification FAILED (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(
  `Verified ${allTopics.length} topic(s): ${questions - byReview} answers recomputed, ${byReview} verbal answers matched a blind review, ${equations} worked equations checked.`,
);
