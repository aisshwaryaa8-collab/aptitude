"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Attempt } from "@/lib/progress";
import { normalise, search } from "@/lib/search";
import { percent, topicStats, type CatalogueTopic } from "@/lib/stats";
import { useProgress } from "@/lib/use-progress";
import { SearchField } from "./search-field";
import { Button } from "./ui";

type BrowserTopic = {
  slug: string;
  title: string;
  /** Other words that should find it. */
  keywords: string[];
  section: { id: string; title: string };
  ready?: CatalogueTopic;
};

function describe(topic: CatalogueTopic, attempts: Attempt[]) {
  const s = topicStats(topic, attempts);
  return s ? `${s.done} of ${topic.questions.length} done, ${percent(s.accuracy)}` : `${topic.questions.length} questions`;
}

const bySection = (topics: BrowserTopic[]) =>
  [...new Set(topics.map((t) => t.section.id))].map((id) => {
    const mine = topics.filter((t) => t.section.id === id);
    return { ...mine[0].section, topics: mine };
  });

export function TopicBrowser({ topics }: { topics: BrowserTopic[] }) {
  const initial = useSearchParams().get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const attempts = useProgress()?.attempts ?? [];
  const searching = normalise(query) !== "";

  const found = search(topics, query, (t) => [t.title, ...t.keywords, t.section.title].join(" "));
  const none = found.length === 0;
  const ready = (none ? topics : found).filter((t) => t.ready);
  const later = found.filter((t) => !t.ready);

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <SearchField value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>
      <div className={searching ? "mt-4 flex flex-wrap items-center gap-x-4 gap-y-2" : "sr-only"}>
        <p role="status" className="text-muted">
          {none
            ? `No topic matches “${query.trim()}”. These are ready to practise.`
            : `${found.length} ${found.length === 1 ? "topic" : "topics"}`}
        </p>
        {none && (
          <Button variant="secondary" onClick={() => setQuery("")}>
            Clear search
          </Button>
        )}
      </div>

      {ready.length > 0 && (
        <section className="mt-9" aria-labelledby="ready-title">
          <h2 id="ready-title" className="text-2xl font-semibold">Ready now</h2>
          {bySection(ready).map((s) => (
            <div key={s.id} id={s.id} className="mt-4">
              <h3 className="text-[0.9375rem] font-medium tracking-normal text-muted">{s.title}</h3>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {s.topics.map((t) => (
                  <li key={t.slug} className="border-b border-line">
                    <Link href={`/topics/${t.slug}`} className="group flex min-h-16 items-center gap-3 py-2">
                      <span className="flex-1 text-lg font-semibold">{t.title}</span>
                      <span className="text-[0.9375rem] text-muted tabular-nums">{describe(t.ready!, attempts)}</span>
                      <ArrowRight
                        className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {later.length > 0 && (
        <section className="mt-12" aria-labelledby="later-title">
          <h2 id="later-title" className="text-2xl font-semibold">Coming later</h2>
          <div className="mt-4 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {bySection(later).map((s) => (
              <div key={s.id}>
                <h3 className="font-semibold tracking-normal">{s.title}</h3>
                <ul className="mt-2 grid gap-1.5 text-muted">
                  {s.topics.map((t) => (
                    <li key={t.slug}>{t.title}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
