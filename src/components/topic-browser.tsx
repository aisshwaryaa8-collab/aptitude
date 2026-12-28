"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Attempt } from "@/lib/progress";
import { percent, topicStats, type CatalogueTopic } from "@/lib/stats";
import { useProgress } from "@/lib/use-progress";
import { SearchField } from "./search-field";

export type BrowserSection = {
  id: string;
  title: string;
  topics: { slug: string; title: string; aliases: string[]; ready?: CatalogueTopic }[];
};

const normalise = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();

function describe(topic: CatalogueTopic, attempts: Attempt[]) {
  const s = topicStats(topic, attempts);
  return s ? `${s.done} of ${topic.questions.length} done, ${percent(s.accuracy)}` : `${topic.questions.length} questions`;
}

export function TopicBrowser({ sections }: { sections: BrowserSection[] }) {
  const initial = useSearchParams().get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const attempts = useProgress()?.attempts ?? [];
  const words = normalise(query).split(" ").filter(Boolean);

  const shown = sections
    .map((s) => ({
      ...s,
      topics: s.topics.filter((t) => {
        const text = normalise([t.title, ...t.aliases, s.title].join(" "));
        return words.every((w) => text.includes(w));
      }),
    }))
    .filter((s) => s.topics.length > 0);
  const count = shown.reduce((n, s) => n + s.topics.length, 0);

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <SearchField value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>
      <p role="status" className={words.length ? "mt-4 text-muted" : "sr-only"}>
        {count === 0
          ? `No topic matches “${query.trim()}”. Check the spelling or try a shorter word.`
          : `${count} ${count === 1 ? "topic" : "topics"}`}
      </p>
      {shown.map((s) => (
        <section key={s.id} id={s.id} className="mt-10" aria-labelledby={`${s.id}-title`}>
          <h2 id={`${s.id}-title`} className="text-xl font-semibold">
            {s.title}
          </h2>
          <ul className="mt-2 grid gap-x-10 sm:grid-cols-2">
            {s.topics.map((t) => (
              <li key={t.slug} className="border-b border-line">
                {t.ready ? (
                  <Link href={`/topics/${t.slug}`} className="group flex min-h-14 items-center gap-3 py-2">
                    <span className="flex-1 font-medium">{t.title}</span>
                    <span className="text-[0.9375rem] text-muted tabular-nums">
                      {describe(t.ready, attempts)}
                    </span>
                    <ArrowRight
                      className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                ) : (
                  <div className="flex min-h-14 items-center gap-3 py-2 text-muted">
                    <span className="flex-1">{t.title}</span>
                    <span className="shrink-0 text-[0.9375rem]">Not built yet</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
