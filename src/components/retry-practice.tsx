"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { PracticeQuestion } from "@/lib/catalogue";
import { newSet } from "@/lib/open-set";
import { getProgress, loadSet, type OpenSet } from "@/lib/progress";
import { retryList, type CatalogueTopic } from "@/lib/stats";
import { useCatalogue, useProgress } from "@/lib/use-progress";
import { useQuestions } from "@/lib/use-questions";
import { PracticeSkeleton } from "./practice-frame";
import { PracticeSet } from "./practice-set";
import { Button, ButtonLink, Card } from "./ui";

const BATCH = 10;

export function RetryPractice({ topics }: { topics: CatalogueTopic[] }) {
  return useProgress() ? <Batch topics={topics} /> : <PracticeSkeleton />;
}

function Batch({ topics: builtIn }: { topics: CatalogueTopic[] }) {
  const topics = useCatalogue(builtIn);
  const params = useSearchParams();
  // Fixed when the page opens: answering correctly must not change the set.
  const [open] = useState(() => loadSet(params.get("set")));
  const [batch] = useState(
    () =>
      open?.questions.map((s) => ({ q: s.id, topic: s.topic })) ??
      retryList(topics, getProgress().attempts).slice(0, BATCH),
  );
  const { questions, failed, retry } = useQuestions(batch.map((a) => a.topic));

  if (!batch.length)
    return (
      <Card className="mt-6">
        <h1 className="text-2xl font-semibold">Nothing to retry</h1>
        <p className="mt-2 max-w-[60ch]">Questions you miss or skip wait here until you get them right.</p>
        <ButtonLink href="/topics" className="mt-6">
          Choose a topic
        </ButtonLink>
      </Card>
    );
  if (failed)
    return (
      <Card className="mt-6">
        <h1 className="text-2xl font-semibold">The questions didn’t load</h1>
        <p className="mt-2">Check your connection and try again.</p>
        <Button onClick={retry} className="mt-6">
          Try again
        </Button>
      </Card>
    );
  if (!questions) return <PracticeSkeleton />;

  const list = batch.map((a) => questions.get(a.q)).filter((q): q is PracticeQuestion => !!q);
  return <Ready open={open?.questions.length === list.length ? open : null} questions={list} />;
}

function Ready({ open, questions }: { open: OpenSet | null; questions: PracticeQuestion[] }) {
  const [start] = useState(() => open ?? newSet(questions, "Retry", getProgress().attempts));
  return <PracticeSet start={start} questions={questions} exit={{ href: "/progress", label: "See progress" }} />;
}
