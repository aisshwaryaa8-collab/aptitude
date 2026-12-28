import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findTopic, readyTopics } from "@content/index";
import { TopicView } from "@/components/topic-view";

export const dynamicParams = false;
export const generateStaticParams = () => readyTopics.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = findTopic((await params).slug);
  return { title: entry?.title, description: entry?.topic.summary };
}

export default async function TopicPage({ params }: Props) {
  const entry = findTopic((await params).slug);
  if (!entry) notFound();
  return (
    <TopicView
      title={entry.title}
      topic={entry.topic}
      checked="Every answer here was worked out a second time by code before it was published."
    />
  );
}
