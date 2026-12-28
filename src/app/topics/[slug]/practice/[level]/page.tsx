import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { findTopic, readyTopics } from "@content/index";
import { PracticeSet } from "@/components/practice-set";
import { rich } from "@/lib/rich";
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

  // Maths is rendered here so the browser never downloads KaTeX's script.
  const questions = entry.topic.questions
    .filter((q) => q.level === level)
    .map((q) => ({
      id: q.id,
      text: rich(q.text),
      options: q.options.map(rich),
      answer: q.answer,
      steps: q.steps.map(rich),
      fastest: rich(q.fastest),
      trap: q.trap && rich(q.trap),
    }));

  return (
    <div className="relative px-4 pt-24 sm:px-6 sm:pt-28">
      <div className="mesh absolute inset-x-0 top-0 h-80" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <Link
          href={`/topics/${slug}`}
          className="-ml-1 inline-flex min-h-11 items-center gap-2 font-medium text-white underline-offset-4 focus-visible:outline-white hover:underline"
        >
          <ArrowLeft className="size-5" aria-hidden /> {entry.title}
        </Link>
        <PracticeSet
          key={level}
          questions={questions}
          slug={slug}
          level={LEVELS[index]}
          next={LEVELS[index + 1]}
        />
      </div>
    </div>
  );
}
