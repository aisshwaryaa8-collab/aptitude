import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allTopics, findTopic, type SectionId } from "@content/index";
import { TopicView } from "@/components/topic-view";

export const dynamicParams = false;
export const generateStaticParams = () => allTopics.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = findTopic((await params).slug);
  return { title: entry?.title, description: entry?.topic.summary };
}

/** Says plainly what was checked, and how. */
const checked: Record<SectionId, string> = {
  quantitative: "Every answer here was worked out a second time by code before it was published.",
  logical: "Every answer here was worked out a second time by code before it was published.",
  pseudocode: "The code in every question was run, and what it printed matches the answer.",
  verbal: "Code can’t prove answers in English. Instead, a second AI model answered every question here without seeing our answer, and it agreed on all of them.",
};

export default async function TopicPage({ params }: Props) {
  const entry = findTopic((await params).slug);
  if (!entry) notFound();
  return (
    <TopicView
      title={entry.title}
      topic={entry.topic}
      checked={checked[entry.section.id]}
    />
  );
}
