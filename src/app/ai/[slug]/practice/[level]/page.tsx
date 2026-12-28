import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LevelPractice } from "@/components/level-practice";
import { Offline } from "@/components/notice-page";
import { PracticeFrame } from "@/components/practice-frame";
import { loadTopic } from "@/lib/ai/topic";
import { outline, renderQuestions } from "@/lib/catalogue";
import { practiceHref } from "@/lib/stats";
import { LEVELS } from "@/lib/types";

type Props = { params: Promise<{ slug: string; level: string }> };

export const metadata: Metadata = { title: "AI topic practice", robots: { index: false } };

export default async function AiPracticePage({ params }: Props) {
  const { slug, level } = await params;
  const state = await loadTopic(slug);
  if (state === "offline") return <Offline />;
  if (state?.status !== "ready") notFound();
  const { title, topic } = state.content;
  const index = LEVELS.findIndex((l) => l.id === level);
  const questions = renderQuestions(topic).filter((q) => q.level === level);
  if (index < 0 || !questions.length) notFound();
  const next = LEVELS.slice(index + 1).find((l) => topic.questions.some((q) => q.level === l.id));

  return (
    <PracticeFrame back={{ href: `/ai/${slug}`, label: title }}>
      <LevelPractice
        key={level}
        questions={questions}
        label={LEVELS[index].label}
        next={next && { href: practiceHref(slug, next.id, "continue"), label: `Go to ${next.label}` }}
        exit={{ href: "/progress", label: "See progress" }}
        remember={outline(title, topic)}
      />
    </PracticeFrame>
  );
}
