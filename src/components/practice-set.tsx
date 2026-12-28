"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { Level } from "@/lib/types";

/** Text fields hold HTML already rendered on the server by `rich()`. */
export type PracticeQuestion = {
  id: string;
  text: string;
  options: string[];
  answer: number;
  steps: string[];
  fastest: string;
  trap?: string;
};

type LevelInfo = { id: Level; label: string };
type Result = "right" | "wrong" | "skipped";

const LETTERS = ["A", "B", "C", "D"];
const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-base font-medium transition-[background-color,opacity] duration-200";
const primary = `${button} bg-action text-on-action hover:opacity-85 disabled:cursor-not-allowed disabled:bg-sunken disabled:text-muted disabled:opacity-100`;
const secondary = `${button} border border-control-line bg-surface text-ink hover:bg-sunken`;

const Html = ({ html, className }: { html: string; className?: string }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

export function PracticeSet({
  questions,
  slug,
  level,
  next,
}: {
  questions: PracticeQuestion[];
  slug: string;
  level: LevelInfo;
  next?: LevelInfo;
}) {
  const [results, setResults] = useState<Result[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const verdict = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Follow the reader: to the verdict after checking, to the top on a new question.
  useEffect(() => {
    if (!moved.current) return;
    if (checked) {
      // Centre it, so the sticky bar never covers the verdict on a phone.
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      verdict.current?.focus({ preventScroll: true });
      verdict.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    } else {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
  }, [checked, index]);

  const done = index >= questions.length;
  const q = questions[Math.min(index, questions.length - 1)];
  const correct = picked === q.answer;

  function check() {
    if (picked === null) return;
    moved.current = true;
    setResults((r) => [...r, correct ? "right" : "wrong"]);
    setChecked(true);
  }
  function advance() {
    moved.current = true;
    setIndex((i) => i + 1);
    setPicked(null);
    setChecked(false);
  }
  function skip() {
    setResults((r) => [...r, "skipped"]);
    advance();
  }
  function restart() {
    moved.current = true;
    setResults([]);
    setIndex(0);
    setPicked(null);
    setChecked(false);
  }

  if (done) {
    const count = (r: Result) => results.filter((x) => x === r).length;
    return (
      <div className="pb-20 pt-3">
        <section className="glass rounded-card p-6 text-ink shadow-lift sm:p-8">
          <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold outline-none">
            {count("right")} of {questions.length} correct
          </h1>
          <p className="mt-2">
            {level.label}. {count("wrong")} wrong, {count("skipped")} skipped.
          </p>
        </section>
        <section className="mt-4 rounded-card bg-surface p-5 text-ink shadow-lift sm:p-8">
          <h2 className="text-xl font-semibold">Your answers</h2>
          <ol className="mt-2 divide-y divide-line">
            {questions.map((item, i) => (
              <li key={item.id} className="flex items-start gap-3 py-3.5">
                <ResultMark result={results[i]} />
                <Html html={item.text} className="min-w-0 flex-1" />
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            {next && (
              <Link href={`/topics/${slug}/practice/${next.id}`} className={primary}>
                Go to {next.label}
              </Link>
            )}
            <button type="button" onClick={restart} className={next ? secondary : primary}>
              <RotateCcw className="size-5" aria-hidden /> Start again
            </button>
            {!next && (
              <Link href={`/topics/${slug}`} className={secondary}>
                Back to the lesson
              </Link>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (checked) advance();
        else check();
      }}
    >
      <h1 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-semibold tabular-nums text-white outline-none">
        {level.label}, question {index + 1} of {questions.length}
      </h1>

      <div className="mt-5 rounded-card bg-surface p-5 text-ink shadow-lift sm:p-8">
        <fieldset disabled={checked}>
          <legend className="text-xl font-medium leading-normal sm:text-[1.375rem]">
            <Html html={q.text} />
          </legend>
          <div className="mt-6 grid gap-3">
            {q.options.map((option, i) => {
              const isAnswer = checked && i === q.answer;
              const isMiss = checked && i === picked && !correct;
              const tone = isAnswer
                ? "border-right-ink bg-right-soft"
                : isMiss
                  ? "border-wrong bg-wrong-soft"
                  : "border-control-line has-checked:border-accent has-checked:bg-accent-soft";
              return (
                <label
                  key={i}
                  className={`flex min-h-14 items-center gap-4 rounded-inner border-[1.5px] px-4 py-2.5 text-lg transition-colors has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-3 has-focus-visible:outline-accent ${tone} ${
                    checked ? "cursor-default" : "hover:bg-sunken"
                  }`}
                >
                  <input
                    type="radio"
                    name="option"
                    value={i}
                    checked={picked === i}
                    onChange={() => setPicked(i)}
                    className="sr-only"
                  />
                  <span className="w-5 shrink-0 font-semibold text-muted" aria-hidden>
                    {LETTERS[i]}
                  </span>
                  <Html html={option} className="flex-1 font-medium tabular-nums" />
                  {isAnswer && (
                    <span className="flex items-center gap-1.5 text-base font-medium text-right-ink">
                      <Check className="size-5" aria-hidden /> Correct
                    </span>
                  )}
                  {isMiss && (
                    <span className="flex items-center gap-1.5 text-base font-medium text-wrong">
                      <X className="size-5" aria-hidden /> Your answer
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      {checked && (
        <section className="mt-4 rounded-card bg-surface p-5 text-ink shadow-lift sm:p-8" aria-live="polite">
          <h2
            ref={verdict}
            tabIndex={-1}
            className={`flex items-center gap-2.5 text-2xl font-semibold outline-none ${correct ? "text-right-ink" : "text-wrong"}`}
          >
            {correct ? <Check className="size-6 shrink-0" aria-hidden /> : <X className="size-6 shrink-0" aria-hidden />}
            {correct ? "Correct" : `Not quite. The answer is ${LETTERS[q.answer]}`}
          </h2>
          {!correct && q.trap && <Html html={q.trap} className="mt-3 block max-w-[65ch]" />}
          <h3 className="mt-7 text-lg font-semibold">Steps</h3>
          <ol className="mt-2 grid max-w-[65ch] list-decimal gap-2.5 pl-5 marker:font-medium">
            {q.steps.map((s, i) => (
              <li key={i} className="pl-1">
                <Html html={s} />
              </li>
            ))}
          </ol>
          <div className="mt-7 rounded-inner bg-accent-soft p-5">
            <h3 className="text-lg font-semibold">Fastest in the exam hall</h3>
            <Html html={q.fastest} className="mt-1.5 block max-w-[62ch]" />
          </div>
        </section>
      )}

      <div className="sticky bottom-0 mt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-surface p-2 text-ink shadow-lift">
          {checked ? (
            <span className="pl-4 text-[0.9375rem] text-muted tabular-nums">
              {results.filter((r) => r === "right").length} correct so far
            </span>
          ) : (
            <button type="button" onClick={skip} className={`${button} hover:bg-sunken`}>
              Skip
            </button>
          )}
          <button type="submit" disabled={picked === null} className={primary}>
            {!checked ? "Check answer" : index + 1 === questions.length ? "See score" : "Next question"}
          </button>
        </div>
      </div>
    </form>
  );
}

function ResultMark({ result }: { result: Result }) {
  if (result === "right")
    return (
      <span className="flex w-24 shrink-0 items-center gap-1.5 font-medium text-right-ink">
        <Check className="size-5" aria-hidden /> Correct
      </span>
    );
  if (result === "wrong")
    return (
      <span className="flex w-24 shrink-0 items-center gap-1.5 font-medium text-wrong">
        <X className="size-5" aria-hidden /> Wrong
      </span>
    );
  return <span className="w-24 shrink-0 pl-6.5 font-medium text-muted">Skipped</span>;
}
