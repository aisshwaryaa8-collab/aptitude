"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { isAiSlug } from "@/lib/ai/names";
import type { PracticeQuestion } from "@/lib/catalogue";
import { newSet, nextOpen } from "@/lib/open-set";
import { getProgress, recordAttempt, saveSet, type OpenSet, type Result } from "@/lib/progress";
import { duration, TARGET_MS } from "@/lib/stats";
import { Stopwatch } from "@/lib/stopwatch";
import { useProgress } from "@/lib/use-progress";
import { ScoreCard } from "./score-card";
import { Solution } from "./solution";
import { Timer } from "./timer";
import { Button, Card, Html } from "./ui";

const LETTERS = ["A", "B", "C", "D"];

export function PracticeSet({
  start,
  questions,
  next,
  exit,
}: {
  /** A new set, or one restored after a refresh. */
  start: OpenSet;
  /** Every question the set refers to. */
  questions: PracticeQuestion[];
  next?: { href: string; label: string };
  exit: { href: string; label: string };
}) {
  const [set, setSet] = useState(start);
  const [stopwatch] = useState(() => new Stopwatch(start.elapsed));
  const showTimer = useProgress()?.showTimer ?? true;

  const heading = useRef<HTMLHeadingElement>(null);
  const verdict = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const { index, picked, finalMs } = set;
  const checked = finalMs !== null;
  const done = index >= set.questions.length;
  const byId = new Map(questions.map((q) => [q.id, q]));

  // The address names the set, so refresh and Back find it again. Delayed until the router is listening.
  useEffect(() => {
    const id = setTimeout(() => window.history.replaceState(null, "", `?set=${start.id}`), 0);
    return () => clearTimeout(id);
  }, [start.id]);

  // Time runs only while a question is open and the page is visible. The place is saved at every step.
  useEffect(() => {
    const store = () => saveSet({ ...set, elapsed: stopwatch.read() });
    const sync = () => {
      if (document.hidden || checked || done) stopwatch.pause();
      else stopwatch.start();
      store();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", store);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pagehide", store);
      store();
      stopwatch.pause();
    };
  }, [set, checked, done, stopwatch]);

  // Follow the reader: to the verdict after checking, to the top on a new question.
  useEffect(() => {
    if (!moved.current) return;
    if (checked) {
      // Centre it, so the bottom bar never covers the verdict on a phone.
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      verdict.current?.focus({ preventScroll: true });
      verdict.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    } else {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
  }, [checked, index, set.startedAt]);

  // A to D or 1 to 4 choose an option. Enter checks, then moves on, wherever focus is.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (done || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const at = e.target as HTMLElement;
    if (e.key === "Enter") {
      if (at.closest("a, button, input, summary")) return; // These already do something on Enter.
      e.preventDefault();
      if (checked) advance();
      else check();
      return;
    }
    if (checked || e.key.length !== 1) return;
    const i = Math.max("abcd".indexOf(e.key.toLowerCase()), "1234".indexOf(e.key));
    if (i >= 0) pick(set.questions[index].order[i]);
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);

  function restart(ids: PracticeQuestion[], label: string) {
    moved.current = true;
    stopwatch.reset();
    setSet(newSet(ids, label, getProgress().attempts, { previous: set, id: set.id }));
  }

  if (done) {
    const all = set.questions.map((s) => byId.get(s.id)!);
    return (
      <ScoreCard
        heading={heading}
        set={set}
        rows={all.map((question) => ({ question, answer: set.answers.find((a) => a.q === question.id)! }))}
        next={next}
        exit={exit}
        onRetry={(missed) => restart(missed, "Retry")}
        onAgain={() => restart(all, set.label)}
      />
    );
  }

  const { order } = set.questions[index];
  const q = byId.get(set.questions[index].id)!;
  const correct = picked === q.answer;

  function pick(option: number) {
    setSet((s) => ({ ...s, picked: option }));
  }
  function record(result: Result) {
    const ms = stopwatch.read();
    recordAttempt({ q: q.id, topic: q.topic, level: q.level, result, ms });
    return { ms, answers: [...set.answers, { q: q.id, picked, result, ms }] };
  }
  function open(answers: OpenSet["answers"]) {
    moved.current = true;
    stopwatch.reset();
    setSet({ ...set, answers, index: nextOpen({ ...set, answers }), picked: null, finalMs: null });
  }
  function check() {
    if (picked === null) return;
    moved.current = true;
    const { ms, answers } = record(correct ? "right" : "wrong");
    setSet({ ...set, answers, finalMs: ms });
  }
  function skip() {
    const { answers } = record("skipped");
    open(answers.map((a) => (a.q === q.id ? { ...a, picked: null } : a)));
  }
  function advance() {
    open(set.answers);
  }

  const last = set.answers.length + (checked ? 0 : 1) === set.questions.length;

  return (
    <form
      className="max-sm:pb-28"
      onSubmit={(e) => {
        e.preventDefault();
        if (checked) advance();
        else check();
      }}
    >
      <div className="mt-1 flex min-h-12 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h1
          ref={heading}
          tabIndex={-1}
          className="min-w-0 grow basis-28 text-xl font-semibold tabular-nums text-white outline-none sm:text-2xl"
        >
          {set.label}, <span className="max-[28rem]:sr-only">question </span>
          {index + 1} of {set.questions.length}
        </h1>
        <Timer
          key={`${set.startedAt}-${index}`}
          stopwatch={stopwatch}
          target={TARGET_MS[q.level]}
          finalMs={finalMs}
          show={showTimer}
        />
      </div>

      <Card className="mt-4">
        {q.given && <div className="given mb-6" dangerouslySetInnerHTML={{ __html: q.given }} />}
        <fieldset disabled={checked}>
          <legend className="text-xl font-medium leading-normal sm:text-[1.375rem]">
            <Html html={q.text} />
          </legend>
          <div className="mt-6 grid gap-3">
            {order.map((option, i) => {
              const isAnswer = checked && option === q.answer;
              const isMiss = checked && option === picked && !correct;
              // Green is kept for "correct", so a choice that is not checked yet stays black and white.
              const tone = isAnswer
                ? "border-right-ink bg-right-soft"
                : isMiss
                  ? "border-wrong bg-wrong-soft"
                  : "border-control-line has-checked:border-ink has-checked:bg-sunken has-checked:inset-ring-1 has-checked:inset-ring-ink";
              return (
                <label
                  key={option}
                  className={`flex min-h-14 items-center gap-x-3 gap-y-1 rounded-inner max-[23rem]:flex-wrap border-[1.5px] px-3 py-2.5 text-lg transition-colors has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-3 has-focus-visible:outline-accent ${tone} ${
                    checked ? "cursor-default" : "hover:bg-sunken"
                  }`}
                >
                  <input
                    type="radio"
                    name="option"
                    value={option}
                    checked={picked === option}
                    onChange={() => pick(option)}
                    className="peer sr-only"
                  />
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full font-semibold text-muted transition-colors peer-checked:bg-action peer-checked:text-on-action"
                    aria-hidden
                  >
                    {LETTERS[i]}
                  </span>
                  <Html html={q.options[option]} className="min-w-0 flex-1 font-medium tabular-nums" />
                  {isAnswer && (
                    <span className="flex items-center gap-1.5 text-base font-medium text-right-ink max-[23rem]:w-full max-[23rem]:pl-11">
                      <Check className="size-5" aria-hidden /> Correct
                    </span>
                  )}
                  {isMiss && (
                    <span className="flex items-center gap-1.5 text-base font-medium text-wrong max-[23rem]:w-full max-[23rem]:pl-11">
                      <X className="size-5" aria-hidden /> Your answer
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
        {isAiSlug(q.topic) && <p className="mt-5 text-[0.9375rem] text-muted">AI-generated, two checks agree</p>}
      </Card>

      {checked && (
        <Card className="mt-4">
          <h2
            ref={verdict}
            tabIndex={-1}
            className={`flex items-center gap-2.5 text-2xl font-semibold outline-none ${correct ? "text-right-ink" : "text-wrong"}`}
          >
            {correct ? <Check className="size-6 shrink-0" aria-hidden /> : <X className="size-6 shrink-0" aria-hidden />}
            {correct ? "Correct" : `Not quite. The answer is ${LETTERS[order.indexOf(q.answer)]}`}
          </h2>
          <p className="mt-2 text-muted">
            {duration(finalMs)} taken. The target is {duration(TARGET_MS[q.level])}.
          </p>
          <Solution question={q} picked={picked} correct={correct} />
        </Card>
      )}

      {/* Fixed on phones, so Check and Next are always under the thumb in the same place. */}
      <div className="z-30 pb-[max(1rem,env(safe-area-inset-bottom))] max-sm:fixed max-sm:inset-x-4 max-sm:bottom-0 sm:sticky sm:bottom-0 sm:mt-4">
        <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-surface p-2 text-ink shadow-lift">
          {checked ? (
            <span className="pl-4 text-[0.9375rem] text-muted tabular-nums">
              {set.answers.filter((a) => a.result === "right").length} correct so far
            </span>
          ) : (
            <Button variant="plain" onClick={skip}>
              Skip
            </Button>
          )}
          <span className="ml-auto hidden text-[0.9375rem] text-muted sm:pointer-fine:block">
            {checked ? "Enter for next" : "A to D to choose, Enter to check"}
          </span>
          <Button type="submit" disabled={picked === null}>
            {!checked ? "Check answer" : last ? "See score" : "Next question"}
          </Button>
        </div>
      </div>
    </form>
  );
}
