import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findTopic, readyTopics } from "@content/index";
import { LevelPractice } from "@/components/level-practice";
import { PracticeFrame, PracticeSkeleton } from "@/components/practice-frame";
import { practiceQuestions } from "@/lib/catalogue";
import { practiceHref } from "@/lib/stats";
import { LEVELS } from "@/lib/types";

export const dynamicParams = false;
export const generateStaticParams = () =>
  readyTopics.flatMap(({ slug }) => LEVELS.map(({ id }) => ({ slug, level: id })));

type Props = { params: Promise<{ slug: string; level: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, level } = await params;
  return { title: `${findTopic(slug)?.title} practice, ${level}` };
}

export default async function PracticePage({ params }: Props) {
  const { slug, level } = await params;
  const entry = findTopic(slug);
  const index = LEVELS.findIndex((l) => l.id === level);
  if (!entry || index < 0) notFound();
  const next = LEVELS[index + 1];

  return (
    <PracticeFrame back={{ href: `/topics/${slug}`, label: entry.title }}>
      <Suspense fallback={<PracticeSkeleton />}>
        <LevelPractice
          key={level}
          questions={practiceQuestions(slug).filter((q) => q.level === level)}
          label={LEVELS[index].label}
          next={next && { href: practiceHref(slug, next.id, "continue"), label: `Go to ${next.label}` }}
          exit={{ href: "/progress", label: "See progress" }}
        />
      </Suspense>
    </PracticeFrame>
  );
}
