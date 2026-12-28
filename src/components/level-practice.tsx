"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { PracticeQuestion } from "@/lib/catalogue";
import { focusSet, newSet, resumeSet } from "@/lib/open-set";
import { getProgress, loadSet, rememberTopic } from "@/lib/progress";
import type { CatalogueTopic } from "@/lib/stats";
import { useProgress } from "@/lib/use-progress";
import { PracticeSkeleton } from "./practice-frame";
import { PracticeSet } from "./practice-set";

type Props = {
  questions: PracticeQuestion[];
  label: string;
  next?: { href: string; label: string };
  exit: { href: string; label: string };
  /** An AI topic, which this browser must remember to show it in Progress. */
  remember?: CatalogueTopic;
};

export function LevelPractice(props: Props) {
  return useProgress() ? <Level {...props} /> : <PracticeSkeleton />;
}

function Level({ questions, label, next, exit, remember }: Props) {
  const params = useSearchParams();
  const [start] = useState(() => {
    const { attempts } = getProgress();
    const open = loadSet(params.get("set"));
    if (open?.questions.every((s) => questions.some((q) => q.id === s.id))) return open;
    if (params.has("focus")) return focusSet(questions, label, attempts);
    // A set this tab no longer has: carry on from the saved answers.
    if (params.has("continue") || params.has("set")) return resumeSet(questions, label, attempts);
    return newSet(questions, label, attempts);
  });
  useEffect(() => {
    if (remember) rememberTopic(remember);
  }, [remember]);
  return <PracticeSet start={start} questions={questions} next={next} exit={exit} />;
}
