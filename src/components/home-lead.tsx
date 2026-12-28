"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nextUp, percent, practiceHref, retryList, summarise, topicHref, WEAK, weakTopics, type CatalogueTopic } from "@/lib/stats";
import { LEVELS } from "@/lib/types";
import { useCatalogue, useProgress } from "@/lib/use-progress";
import { WeakList } from "./progress-view";
import { ButtonLink, Card } from "./ui";

const levelName = (id: string) => LEVELS.find((l) => l.id === id)!.label;

/** The gradient panel: one tap into the next question. */
export function HomeLead({ topics: builtIn }: { topics: CatalogueTopic[] }) {
  const topics = useCatalogue(builtIn);
  const progress = useProgress();
  const attempts = progress?.attempts ?? [];
  const next = nextUp(topics, attempts);
  const started = attempts.length > 0;
  const all = summarise(attempts);
  const missed = retryList(topics, attempts).length;

  const view = !next
    ? {
        title: "You’ve seen every question",
        text: `${all ? `${percent(all.accuracy)} accuracy so far. ` : ""}${missed ? "Clear your retry list next." : "Go through a topic again to get faster."}`,
        href: missed ? "/retry" : "/topics",
        action: missed ? "Retry" : "Topics",
      }
    : {
        title: started ? `Continue ${next.topic.title}` : `Start with ${next.topic.title}`,
        text: started ? `${levelName(next.level)}, question ${next.position} of ${next.total}` : "Practice for placement aptitude tests: short lessons, timed questions and worked solutions. Every numerical answer is checked by code.",
        href: practiceHref(next.topic.slug, next.level, "continue"),
        action: started ? "Continue" : "Practise",
      };

  return (
    // Hidden, not removed, until saved progress is read: the page never jumps or shows the wrong topic.
    <div className={progress ? "" : "invisible"}>
      <h1 className="text-4xl font-semibold sm:text-5xl">{view.title}</h1>
      <p className="mt-4 min-h-14 max-w-[29rem] text-lg leading-relaxed tabular-nums">{view.text}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ButtonLink variant="onMesh" href={view.href}>
          {view.action} <ArrowRight className="size-5" aria-hidden />
        </ButtonLink>
        {next && (
          <Link
            href={topicHref(next.topic.slug)}
            className="flex min-h-11 items-center font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            Read the lesson
          </Link>
        )}
      </div>
    </div>
  );
}

/** Weak areas and retry list, once there is something to show. The rest of the page waits so it never jumps. */
export function HomeBody({ topics: builtIn, children }: { topics: CatalogueTopic[]; children: React.ReactNode }) {
  const topics = useCatalogue(builtIn);
  const progress = useProgress();
  const attempts = progress?.attempts ?? [];
  const weak = weakTopics(topics, attempts);
  const retry = retryList(topics, attempts);
  const oldest = retry[0] && topics.find((t) => t.slug === retry[0].topic)?.title;

  return (
    <div className={`mx-auto -mt-14 grid max-w-6xl gap-6 ${progress ? "" : "invisible"}`}>
    {attempts.length > 0 && (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card aria-labelledby="home-weak">
        <h2 id="home-weak" className="text-xl font-semibold">Weak areas</h2>
        {weak.length ? (
            <WeakList weak={weak.slice(0, 3)} attempts={attempts} />
          ) : (
            <p className="mt-2 text-muted">
              None right now. Topics show here after {WEAK.minAnswers} answers if you are often wrong or slow.
            </p>
          )}
      </Card>
      <Card aria-labelledby="home-retry">
        <h2 id="home-retry" className="text-xl font-semibold">Retry list</h2>
        {retry.length ? (
            <div className="mt-2 flex items-center gap-4 py-3.5 pb-0">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold tabular-nums">
                  {retry.length} {retry.length === 1 ? "question" : "questions"}
                </span>
                <span className="block text-[0.9375rem] text-muted">Longest waiting: {oldest}</span>
              </span>
              <ButtonLink variant="secondary" href="/retry" aria-label="Retry missed questions">Retry</ButtonLink>
            </div>
          ) : (
            <p className="mt-2 text-muted">Empty. Questions you miss or skip wait here until you get them right.</p>
          )}
      </Card>
    </div>
    )}
    {children}
    </div>
  );
}
