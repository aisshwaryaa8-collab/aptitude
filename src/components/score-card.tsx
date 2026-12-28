import { Check, ChevronDown, RotateCcw, X } from "lucide-react";
import type { PracticeQuestion } from "@/lib/catalogue";
import type { OpenSet, Result, SetAnswer } from "@/lib/progress";
import { duration, percent, previousResult, summarise, TARGET_MS, topicHref, WEAK } from "@/lib/stats";
import { useProgress } from "@/lib/use-progress";
import { Solution } from "./solution";
import { Button, ButtonLink, Card, Html } from "./ui";

type Row = { question: PracticeQuestion; answer: SetAnswer };

export function ScoreCard({
  heading,
  set,
  rows,
  next,
  exit,
  onRetry,
  onAgain,
}: {
  heading: React.RefObject<HTMLHeadingElement | null>;
  set: OpenSet;
  rows: Row[];
  next?: { href: string; label: string };
  exit: { href: string; label: string };
  onRetry: (missed: PracticeQuestion[]) => void;
  onAgain: () => void;
}) {
  const progress = useProgress();
  const count = (r: Result) => rows.filter((a) => a.answer.result === r).length;
  const missed = rows.filter((a) => a.answer.result !== "right").map((a) => a.question);
  const earlier = rows.filter((a) => a.answer.earlier).length;
  const s = summarise(rows.map(({ question, answer }) => ({ ...answer, level: question.level })));
  const over = rows.filter((a) => a.answer.result !== "skipped" && a.answer.ms > TARGET_MS[a.question.level]).length;
  // A retry set is all misses by definition, so comparing it with last time says nothing.
  const before = earlier || set.label === "Retry"
    ? null
    : previousResult(rows.map((a) => a.question.id), progress?.attempts ?? [], set.startedAt);
  const topics = new Set(rows.map((a) => a.question.topic));
  const lesson = s && s.accuracy < WEAK.accuracy && topics.size === 1 ? topicHref([...topics][0]) : null;

  const note = before
    ? `Last time on these questions: ${before.right} of ${rows.length} correct${before.summary ? `, ${duration(before.summary.avgMs)} each` : ""}.`
    : s && !over && count("right") === rows.length
      ? "Every answer was inside the target time."
      : null;

  const facts = [
    { name: "Accuracy", value: s ? percent(s.accuracy) : "No answers" },
    { name: "Average time", value: s ? duration(s.avgMs) : "No answers" },
    { name: "Over target time", value: s ? `${over} of ${s.answered}` : "No answers" },
  ];

  return (
    <div className="pb-8 pt-3">
      <section className="glass rounded-card p-6 text-ink shadow-lift sm:p-8">
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tabular-nums outline-none">
          {count("right")} of {rows.length} correct
        </h1>
        <p className="mt-1.5 tabular-nums">
          {set.label}. {count("wrong")} wrong, {count("skipped")} skipped.
          {earlier > 0 && ` Includes ${earlier} from an earlier visit.`}
        </p>
        <dl className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.name} className="flex items-baseline justify-between gap-4 sm:block">
              <dt>{f.name}</dt>
              <dd className="text-lg font-semibold tabular-nums">{f.value}</dd>
            </div>
          ))}
        </dl>
        {note && <p className="mt-4 font-medium tabular-nums">{note}</p>}
      </section>
      {progress?.saved === false && (
        <p role="status" className="mt-4 rounded-inner bg-wrong-soft px-5 py-4 text-ink">
          This browser isn’t letting the site save, so these answers will be lost when you close the page. Free up
          storage or leave private browsing to keep them.
        </p>
      )}
      <Card className="mt-4">
        <h2 className="text-xl font-semibold">Your answers</h2>
        <p className="mt-1.5 text-muted">Open a question to see its solution.</p>
        <ol className="mt-2 divide-y divide-line">
          {rows.map(({ question: q, answer: a }) => (
            <li key={q.id}>
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-start gap-3 rounded-inner py-3.5 [&::-webkit-details-marker]:hidden">
                  <span className="grid flex-1 gap-x-4 gap-y-1 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                    <ResultMark result={a.result} ms={a.ms} />
                    <Html html={q.text} />
                  </span>
                  <ChevronDown
                    className="mt-0.5 size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="pb-6 sm:pl-[10.5rem]">
                  {q.given && <div className="given mb-5" dangerouslySetInnerHTML={{ __html: q.given }} />}
                  <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
                    {a.result === "wrong" && a.picked !== null && (
                      <>
                        <dt className="text-muted">Your answer</dt>
                        <dd className="font-semibold"><Html html={q.options[a.picked]} /></dd>
                      </>
                    )}
                    <dt className="text-muted">Correct answer</dt>
                    <dd className="font-semibold"><Html html={q.options[q.answer]} /></dd>
                  </dl>
                  <Solution question={q} picked={a.picked} correct={a.result === "right"} />
                </div>
              </details>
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
          {lesson && (
            <ButtonLink href={lesson} variant="secondary">
              Read the lesson
            </ButtonLink>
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
