"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { isAiSlug } from "@/lib/ai/names";
import { exportProgress, importProgress, MAX_IMPORT_BYTES, type Attempt } from "@/lib/progress";
import {
  allTopicStats,
  duration,
  percent,
  practiceHref,
  retryList,
  summarise,
  topicHref,
  WEAK,
  weakestLevel,
  weakTopics,
  type CatalogueTopic,
  type TopicStats,
} from "@/lib/stats";
import { LEVELS } from "@/lib/types";
import { useCatalogue, useProgress } from "@/lib/use-progress";
import { useQuestions } from "@/lib/use-questions";
import { Button, ButtonLink, Card, Html } from "./ui";

export const weakReason = (s: TopicStats) =>
  s.lowAccuracy && s.slow ? "Low accuracy and slow" : s.lowAccuracy ? "Low accuracy" : "Slow";

export function ProgressView({ topics: builtIn }: { topics: CatalogueTopic[] }) {
  const progress = useProgress();
  const topics = useCatalogue(builtIn);
  if (!progress) return <Card className="min-h-96" aria-busy aria-label="Loading progress" />;

  const { attempts, saved } = progress;
  const all = summarise(attempts);
  const stats = allTopicStats(topics, attempts);
  const weak = weakTopics(topics, attempts);
  const retry = retryList(topics, attempts);

  return (
    <div className="grid grid-cols-1 gap-6">
      {!saved && (
        <p role="status" className="rounded-inner bg-wrong-soft px-5 py-4 text-ink">
          This browser isn’t letting the site save. Export your progress before you close the page.
        </p>
      )}

      <Card aria-labelledby="overall">
        {all ? (
          <>
            <h2 id="overall" className="text-3xl font-semibold tabular-nums">
              {percent(all.accuracy)} accuracy
            </h2>
            <p className="mt-1.5 text-lg text-muted tabular-nums">
              {all.right} of {all.answered} answers correct, {duration(all.avgMs)} each on average.
            </p>
          </>
        ) : (
          <>
            <h2 id="overall" className="text-3xl font-semibold">No answers yet</h2>
            <p className="mt-1.5 max-w-[60ch] text-lg text-muted">
              Your accuracy and speed in each topic show here once you answer a question.
            </p>
            <ButtonLink href="/topics" className="mt-6">Choose a topic</ButtonLink>
          </>
        )}

        {stats.length > 0 && (
          <div className="mt-6">
            <div aria-hidden className="hidden grid-cols-[minmax(0,1fr)_7rem_8rem_11rem] gap-4 border-b border-line pb-2 text-[0.9375rem] text-muted sm:grid">
              <span>Topic</span>
              <span>Accuracy</span>
              <span>Average time</span>
              <span>Speed</span>
            </div>
            <ul className="divide-y divide-line">
              {stats.map((s) => (
                <li
                  key={s.topic.slug}
                  className="grid gap-x-4 gap-y-1 py-4 sm:grid-cols-[minmax(0,1fr)_7rem_8rem_11rem] sm:items-center"
                >
                  <span className="mb-1 sm:mb-0">
                    <Link href={topicHref(s.topic.slug)} className="inline-flex min-h-11 items-center text-lg font-semibold underline-offset-4 hover:underline">
                      {s.topic.title}
                    </Link>
                    <span className="block text-[0.9375rem] text-muted tabular-nums">
                      {s.done} of {s.topic.questions.length} questions done{isAiSlug(s.topic.slug) && ", AI-generated"}
                    </span>
                  </span>
                  <Cell label="Accuracy" value={percent(s.accuracy)} />
                  <Cell label="Average time" value={duration(s.avgMs)} />
                  <Cell label="Speed" value={s.pace > WEAK.pace ? "Slow" : s.pace > 1 ? "Just over target" : "On target"} />
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-[68ch] text-[0.9375rem] text-muted">
              Topic figures use your last {WEAK.window} answers. Skipped questions are not counted. Targets are 45s for
              Easy, 1m 15s for Medium and 2m for Hard. They are this site’s own, not any company’s limits.
            </p>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <Card aria-labelledby="weak">
          <h2 id="weak" className="text-2xl font-semibold">Weak areas</h2>
          {weak.length ? (
            <WeakList weak={weak} attempts={attempts} />
          ) : (
            <p className="mt-2 text-muted">
              None right now. A topic shows here after {WEAK.minAnswers} answers if accuracy is under{" "}
              {percent(WEAK.accuracy)} or your usual time is over {WEAK.pace} times the target.
            </p>
          )}
        </Card>
        <RetryCard retry={retry} topics={topics} />
        <Transfer attempts={attempts} />
      </div>
    </div>
  );
}

const Cell = ({ label, value }: { label: string; value: string }) => (
  <span className="flex justify-between gap-4 tabular-nums">
    <span className="text-muted sm:sr-only">{label}</span>
    <span className="font-medium">{value}</span>
  </span>
);

export function WeakList({ weak, attempts }: { weak: TopicStats[]; attempts: Attempt[] }) {
  return (
    <ul className="mt-2 divide-y divide-line">
      {weak.map((s) => {
        const level = weakestLevel(s.topic.slug, attempts);
        const name = LEVELS.find((l) => l.id === level)!.label;
        return (
        <li key={s.topic.slug} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3.5 last:pb-0">
          <span className="min-w-0 grow basis-28">
            <span className="block font-semibold">{s.topic.title}</span>
            <span className="block text-[0.9375rem] text-muted tabular-nums">
              {weakReason(s)}: {percent(s.accuracy)}, {duration(s.avgMs)} each
            </span>
          </span>
          <ButtonLink
            variant="secondary"
            href={practiceHref(s.topic.slug, level, "focus")}
            aria-label={`Practise ${name}: ${s.topic.title}`}
            className="shrink-0"
          >
            Practise {name}
          </ButtonLink>
        </li>
        );
      })}
    </ul>
  );
}

const PREVIEW = 5;

function RetryCard({ retry, topics }: { retry: Attempt[]; topics: CatalogueTopic[] }) {
  const { questions, failed } = useQuestions(retry.map((a) => a.topic));
  const title = (slug: string) => topics.find((t) => t.slug === slug)?.title;
  return (
    <Card id="retry" aria-labelledby="retry-title" className="lg:row-span-2">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 id="retry-title" className="text-2xl font-semibold tabular-nums">
          Retry list{retry.length > 0 && ` (${retry.length})`}
        </h2>
        {retry.length > 0 && <ButtonLink href="/retry">Retry</ButtonLink>}
      </div>
      {retry.length === 0 ? (
        <p className="mt-2 text-muted">Empty. Questions you miss or skip wait here until you get them right.</p>
      ) : (
        <>
          <ul className="mt-2 divide-y divide-line">
            {retry.slice(0, PREVIEW).map((a) => {
              const q = questions?.get(a.q);
              return (
                <li key={a.q} className="py-3.5 last:pb-0">
                  {q ? <Html html={q.text} className="block" /> : <span className="block min-h-6">{failed ? "Question text didn’t load." : ""}</span>}
                  <span className="mt-0.5 block text-[0.9375rem] text-muted">
                    {title(a.topic)}, {a.level}, {a.result}
                  </span>
                </li>
              );
            })}
          </ul>
          {retry.length > PREVIEW && <p className="mt-3 text-muted">And {retry.length - PREVIEW} more.</p>}
        </>
      )}
    </Card>
  );
}

const answers = (n: number) => `${n} ${n === 1 ? "answer" : "answers"}`;

function Transfer({ attempts }: { attempts: Attempt[] }) {
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  function save() {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `aptitude-progress-${new Date().toLocaleDateString("en-CA")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage({ ok: true, text: `Exported ${answers(attempts.length)}. Look in your downloads.` });
  }

  async function open(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0];
    e.target.value = ""; // So the same file can be chosen again.
    if (!picked) return;
    if (picked.size > MAX_IMPORT_BYTES) {
      setMessage({ ok: false, text: "This file is too large to be a progress file. Nothing was imported." });
      return;
    }
    let text: string;
    try {
      text = await picked.text();
    } catch {
      setMessage({ ok: false, text: "The file couldn’t be opened. Try choosing it again." });
      return;
    }
    const r = importProgress(text);
    if (!r.ok) return setMessage({ ok: false, text: r.error });
    const notes = [
      r.added ? `Added ${answers(r.added)}.` : "Nothing new to add.",
      r.already ? `${answers(r.already)} already here.` : "",
      r.unreadable ? `${answers(r.unreadable)} damaged and left out.` : "",
    ];
    setMessage({ ok: true, text: notes.filter(Boolean).join(" ") });
  }

  return (
    <Card aria-labelledby="transfer">
      <h2 id="transfer" className="text-2xl font-semibold">Keep a copy</h2>
      <p className="mt-2 max-w-[65ch] text-muted">
        Progress is saved only in this browser, and clearing browser data erases it. Export a file to back it up or move
        it to another device. Importing adds to what is here and never removes anything.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={save} disabled={attempts.length === 0}>
          <Download className="size-5" aria-hidden /> Export progress
        </Button>
        <Button variant="secondary" onClick={() => file.current?.click()}>
          <Upload className="size-5" aria-hidden /> Import progress
        </Button>
        <input ref={file} type="file" accept=".json,application/json" onChange={open} className="hidden" aria-label="Progress file" />
      </div>
      <p role="status" className={`mt-4 font-medium empty:mt-0 ${message?.ok === false ? "text-wrong" : ""}`}>
        {message?.text}
      </p>
    </Card>
  );
}
