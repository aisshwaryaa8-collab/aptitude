"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { PracticeQuestion } from "@/lib/catalogue";
import { focusSet, newSet, resumeSet } from "@/lib/open-set";
import { getProgress, loadSet } from "@/lib/progress";
import { useProgress } from "@/lib/use-progress";
import { PracticeSkeleton } from "./practice-frame";
import { PracticeSet } from "./practice-set";

type Props = {
  questions: PracticeQuestion[];
  label: string;
  next?: { href: string; label: string };
  exit: { href: string; label: string };
};

export function LevelPractice(props: Props) {
  return useProgress() ? <Level {...props} /> : <PracticeSkeleton />;
}

function Level({ questions, label, next, exit }: Props) {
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
  return <PracticeSet start={start} questions={questions} next={next} exit={exit} />;
}
