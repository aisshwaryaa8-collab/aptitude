"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { PracticeQuestion } from "@/lib/catalogue";
import { recordAttempt, type Result } from "@/lib/progress";
import { duration, percent, summarise, TARGET_MS } from "@/lib/stats";
import { Stopwatch } from "@/lib/stopwatch";
import { useProgress } from "@/lib/use-progress";
import { Timer } from "./timer";
import { Button, ButtonLink, Card, Html } from "./ui";

type Answer = { question: PracticeQuestion; result: Result; ms: number };

const LETTERS = ["A", "B", "C", "D"];

export function PracticeSet({
  questions,
  label,
  startAt = 0,
  next,
  exit,
}: {
  questions: PracticeQuestion[];
  /** Name of the set: "Easy", "Medium", "Hard" or "Retry list". */
  label: string;
  startAt?: number;
  next?: { href: string; label: string };
  exit: { href: string; label: string };
}) {
  const [set, setSet] = useState({ questions, label });
  const [index, setIndex] = useState(startAt);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [finalMs, setFinalMs] = useState<number | null>(null);
  const [stopwatch] = useState(() => new Stopwatch());
  const showTimer = useProgress()?.showTimer ?? true;

  const heading = useRef<HTMLHeadingElement>(null);
  const verdict = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const checked = finalMs !== null;
  const done = index >= set.questions.length;

  // Time runs only while a question is open and the page is visible.
  useEffect(() => {
    if (checked || done) return;
    const sync = () => (document.hidden ? stopwatch.pause() : stopwatch.start());
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      stopwatch.pause();
    };
  }, [checked, done, index, set, stopwatch]);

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
  }, [checked, index, set]);

  function save(question: PracticeQuestion, result: Result) {
    const ms = stopwatch.read();
    recordAttempt({ q: question.id, topic: question.topic, level: question.level, result, ms });
    setAnswers((a) => [...a, { question, result, ms }]);
    return ms;
  }
  function open(i: number) {
    moved.current = true;
    stopwatch.reset();
    setIndex(i);
    setPicked(null);
    setFinalMs(null);
  }
  function restart(nextSet: typeof set) {
    setSet(nextSet);
    setAnswers([]);
    open(0);
  }

  if (done) {
    return (
      <ScoreCard
        heading={heading}
        label={set.label}
        answers={answers}
        next={next}
        exit={exit}
        onRetry={(missed) => restart({ questions: missed, label: "Retry" })}
        onAgain={() => restart({ questions, label })}
      />
    );
  }

  const q = set.questions[index];
  const correct = picked === q.answer;

  function check() {
    if (picked === null) return;
    moved.current = true;
    setFinalMs(save(q, correct ? "right" : "wrong"));
  }
  function skip() {
    save(q, "skipped");
    open(index + 1);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (checked) open(index + 1);
        else check();
      }}
    >
      <div className="mt-1 flex min-h-12 items-center justify-between gap-3">
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-xl font-semibold tabular-nums text-white outline-none sm:text-2xl"
        >
          {set.label}, <span className="max-[28rem]:sr-only">question </span>
          {index + 1} of {set.questions.length}
        </h1>
        <Timer
          key={`${set.label}-${index}`}
          stopwatch={stopwatch}
          target={TARGET_MS[q.level]}
          finalMs={finalMs}
          show={showTimer}
        />
      </div>

      <Card className="mt-4">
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
      </Card>

      {checked && (
        <Card className="mt-4">
          <h2
            ref={verdict}
            tabIndex={-1}
            className={`flex items-center gap-2.5 text-2xl font-semibold outline-none ${correct ? "text-right-ink" : "text-wrong"}`}
          >
            {correct ? <Check className="size-6 shrink-0" aria-hidden /> : <X className="size-6 shrink-0" aria-hidden />}
            {correct ? "Correct" : `Not quite. The answer is ${LETTERS[q.answer]}`}
          </h2>
          <p className="mt-2 text-muted">
            {duration(finalMs)} taken. The target is {duration(TARGET_MS[q.level])}.
          </p>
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
        </Card>
      )}

      <div className="sticky bottom-0 mt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-surface p-2 text-ink shadow-lift">
          {checked ? (
            <span className="pl-4 text-[0.9375rem] text-muted tabular-nums">
              {answers.filter((a) => a.result === "right").length} correct so far
            </span>
          ) : (
            <Button variant="plain" onClick={skip}>
              Skip
            </Button>
          )}
          <Button type="submit" disabled={picked === null}>
            {!checked ? "Check answer" : index + 1 === set.questions.length ? "See score" : "Next question"}
          </Button>
        </div>
      </div>
    </form>
  );
}

function ScoreCard({
  heading,
  label,
  answers,
  next,
  exit,
  onRetry,
  onAgain,
}: {
  heading: React.RefObject<HTMLHeadingElement | null>;
  label: string;
  answers: Answer[];
  next?: { href: string; label: string };
  exit: { href: string; label: string };
  onRetry: (missed: PracticeQuestion[]) => void;
  onAgain: () => void;
}) {
  const saved = useProgress()?.saved ?? true;
  const count = (r: Result) => answers.filter((a) => a.result === r).length;
  const missed = answers.filter((a) => a.result !== "right").map((a) => a.question);
  const s = summarise(answers.map((a) => ({ result: a.result, ms: a.ms, level: a.question.level })));
  const over = answers.filter((a) => a.result !== "skipped" && a.ms > TARGET_MS[a.question.level]).length;

  const facts = [
    { name: "Accuracy", value: s ? percent(s.accuracy) : "No answers" },
    { name: "Average time", value: s ? duration(s.avgMs) : "No answers" },
    { name: "Over target time", value: s ? `${over} of ${s.answered}` : "No answers" },
  ];

  return (
    <div className="pb-8 pt-3">
      <section className="glass rounded-card p-6 text-ink shadow-lift sm:p-8">
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tabular-nums outline-none">
          {count("right")} of {answers.length} correct
        </h1>
        <p className="mt-1.5">
          {label}. {count("wrong")} wrong, {count("skipped")} skipped.
        </p>
        <dl className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.name} className="flex items-baseline justify-between gap-4 sm:block">
              <dt>{f.name}</dt>
              <dd className="text-lg font-semibold tabular-nums">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      {!saved && (
        <p role="status" className="mt-4 rounded-inner bg-wrong-soft px-5 py-4 text-ink">
          This browser isn’t letting the site save, so these answers will be lost when you close the page. Free up
          storage or leave private browsing to keep them.
        </p>
      )}
      <Card className="mt-4">
        <h2 className="text-xl font-semibold">Your answers</h2>
        <ol className="mt-2 divide-y divide-line">
          {answers.map((a) => (
            <li key={a.question.id} className="grid gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
              <ResultMark result={a.result} ms={a.ms} />
              <Html html={a.question.text} />
            </li>
          ))}
        </ol>
        {missed.length > 0 && (
          <p className="mt-4 max-w-[60ch] text-muted">
            Missed and skipped questions stay on your retry list until you get them right.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {missed.length > 0 && (
            <Button onClick={() => onRetry(missed)}>
              <RotateCcw className="size-5" aria-hidden /> Retry {missed.length} missed
            </Button>
          )}
          {next && (
            <ButtonLink href={next.href} variant={missed.length ? "secondary" : "primary"}>
              {next.label}
            </ButtonLink>
          )}
          {!missed.length && (
            <Button variant="secondary" onClick={onAgain}>
              Start again
            </Button>
          )}
          <ButtonLink href={exit.href} variant="secondary">
            {exit.label}
          </ButtonLink>
        </div>
      </Card>
    </div>
  );
}

function ResultMark({ result, ms }: { result: Result; ms: number }) {
  const look = {
    right: { text: "Correct", tone: "text-right-ink", icon: <Check className="size-5" aria-hidden /> },
    wrong: { text: "Wrong", tone: "text-wrong", icon: <X className="size-5" aria-hidden /> },
    skipped: { text: "Skipped", tone: "text-muted", icon: null },
  }[result];
  return (
    <span className="flex items-center gap-2 self-start">
      <span className={`flex items-center gap-1.5 font-medium ${look.tone}`}>
        {look.icon} {look.text}
      </span>
      {result !== "skipped" && <span className="text-muted tabular-nums">{duration(ms)}</span>}
    </span>
  );
}
