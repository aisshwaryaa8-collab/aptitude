"use client";

import { useState } from "react";
import type { PracticeQuestion } from "@/lib/catalogue";
import { getProgress } from "@/lib/progress";
import { retryList, type CatalogueTopic } from "@/lib/stats";
import { useProgress } from "@/lib/use-progress";
import { useQuestions } from "@/lib/use-questions";
import { PracticeSkeleton } from "./practice-frame";
import { PracticeSet } from "./practice-set";
import { Button, ButtonLink, Card } from "./ui";

const BATCH = 10;

export function RetryPractice({ topics }: { topics: CatalogueTopic[] }) {
  return useProgress() ? <Batch topics={topics} /> : <PracticeSkeleton />;
}

function Batch({ topics }: { topics: CatalogueTopic[] }) {
  // Fixed when the page opens: answering correctly must not reshuffle the set.
  const [batch] = useState(() => retryList(topics, getProgress().attempts).slice(0, BATCH));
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

  return (
    <PracticeSet
      label="Retry"
      questions={batch.map((a) => questions.get(a.q)).filter((q): q is PracticeQuestion => !!q)}
      exit={{ href: "/progress", label: "See progress" }}
    />
  );
}
