import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { findTopic, sections } from "@content/index";
import { SearchField } from "@/components/search-field";
import { Card } from "@/components/ui";
import { HomeLead, HomeProgress } from "@/components/home-lead";
import { catalogue } from "@/lib/catalogue";

export default function Home() {
  const first = findTopic("percentages")!;
  return (
    <>
      <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <HomeLead topics={catalogue} firstSummary={first.topic.summary} />
        </div>
      </div>

      <div className="px-4 pb-20 sm:px-6">
        <div className="mx-auto -mt-14 grid max-w-6xl gap-6">
        <HomeProgress topics={catalogue} />
        <Card aria-label="Topics">
          <form action="/topics" role="search">
            <SearchField />
          </form>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {sections.map((s) => {
              const ready = s.topics.filter((t) => t.topic).length;
              return (
                <li key={s.id} className="border-b border-line last:border-0 sm:nth-last-2:border-0">
                  <Link href={`/topics#${s.id}`} className="group flex min-h-18 items-center gap-4 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold tracking-tight">{s.title}</span>
                      <span className="block text-[0.9375rem] text-muted">
                        {s.topics.length} topics, {ready || "none"} ready
                      </span>
                    </span>
                    <ArrowRight
                      className="size-5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>
        </div>
      </div>
    </>
  );
}
