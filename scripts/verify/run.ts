import { readyTopics } from "../../content/index";
import { math, rich } from "../../src/lib/rich";
import type { Topic } from "../../src/lib/types";
import type { Fraction } from "../../src/lib/exact/fraction";
import { checks as percentages } from "./percentages";
import { checkEquations, evaluate, parseOption } from "../../src/lib/exact/tex";

/** Answers worked out from scratch by code, by topic slug. */
const registry: Record<string, Record<string, () => Fraction>> = { percentages };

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
  if (!checks) return errors.push(`${topic.slug}: no answer checks registered`);

  topic.concept.forEach((c) => c.body.forEach((b) => checkText(`${topic.slug} concept "${c.title}"`, b)));
  topic.examples.forEach((e, i) =>
    [e.question, ...e.steps, e.answer].forEach((s) => checkText(`${topic.slug} example ${i + 1}`, s)),
  );
  topic.shortcuts.forEach((s) =>
    [s.how, s.example, s.limits].forEach((x) => checkText(`${topic.slug} shortcut "${s.name}"`, x)),
  );
  topic.traps.forEach((t) => [t.mistake, t.fix].forEach((x) => checkText(`${topic.slug} trap`, x)));
  topic.formulas.forEach((f) => {
    try {
      math(f.tex, true);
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

    const headings = [...topic.concept.map((c) => c.title), ...[...topic.formulas, ...topic.shortcuts].map((x) => x.name)];
    if (!headings.includes(q.lesson)) errors.push(`${q.id}: no lesson heading "${q.lesson}"`);
    if (q.trap?.option === q.answer) errors.push(`${q.id}: the trap points at the right answer`);
    if (q.trap && !plain(q.trap.text).includes(plain(q.options[q.trap.option])))
      errors.push(`${q.id}: the trap does not mention its own option`);

    const check = checks[q.id];
    if (!check) {
      errors.push(`${q.id}: no independent check`);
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

    let truth: Fraction;
    try {
      truth = check();
    } catch (e) {
      errors.push(`${q.id}: ${(e as Error).message}`);
      continue;
    }
    const correct = values.flatMap((v, i) => (v.eq(truth) ? [i] : []));
    if (correct.length !== 1 || correct[0] !== q.answer) {
      errors.push(`${q.id}: stored answer is "${q.options[q.answer]}" but code finds ${truth}`);
    }

    const answer = plain(q.options[q.answer]);
    const bare = answer.replace(/^₹|%$| ?kg$/g, "");
    if (!plain(q.steps.join(" ")).includes(bare)) errors.push(`${q.id}: steps never reach the answer`);
    if (!plain(q.fastest).includes(bare)) errors.push(`${q.id}: fastest method never reaches the answer`);
  }

  for (const id of Object.keys(checks)) if (!ids.has(id)) errors.push(`${id}: check has no question`);
  for (const level of ["easy", "medium", "hard"]) {
    const n = topic.questions.filter((q) => q.level === level).length;
    if (n !== PER_LEVEL) errors.push(`${topic.slug}: ${n} ${level} questions, expected ${PER_LEVEL}`);
  }
}

readyTopics.forEach((e) => verifyTopic(e.topic));

if (errors.length) {
  console.error(`\nVerification FAILED (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(
  `Verified ${readyTopics.length} topic(s): ${questions} answers recomputed, ${equations} worked equations checked.`,
);
