import type { Metadata } from "next";
import { Suspense } from "react";
import { allTopics } from "@content/index";
import { TopicBrowser } from "@/components/topic-browser";
import { Card } from "@/components/ui";
import { catalogue } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Topics" };

export default function TopicsPage() {
  const list = allTopics.map((t) => ({
    slug: t.slug,
    title: t.title,
    keywords: [...t.aliases, ...t.section.aliases],
    section: { id: t.section.id, title: t.section.title },
    outline: catalogue.find((c) => c.slug === t.slug)!,
  }));
  return (
    <>
      <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
        <h1 className="mx-auto max-w-6xl text-4xl font-semibold sm:text-5xl">Topics</h1>
      </div>
      <div className="px-4 pb-20 sm:px-6">
        <Card className="mx-auto -mt-14 max-w-6xl">
          <Suspense fallback={<div className="h-14 rounded-full bg-sunken" />}>
            <TopicBrowser topics={list} />
          </Suspense>
        </Card>
      </div>
    </>
  );
}
