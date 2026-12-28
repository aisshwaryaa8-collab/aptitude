"use client";

import { levelDone, nextInTopic, practiceHref, type CatalogueTopic } from "@/lib/stats";
import { LEVELS } from "@/lib/types";
import { useProgress } from "@/lib/use-progress";
import { ButtonLink } from "./ui";

export function LevelList({ topic }: { topic: CatalogueTopic }) {
  const attempts = useProgress()?.attempts ?? [];
  const current = nextInTopic(topic, attempts)?.level ?? "easy";
  return (
    <ul className="mt-4 divide-y divide-line">
      {LEVELS.map((l) => {
        const { done, skipped, total } = levelDone(topic, l.id, attempts);
        if (!total) return null; // An AI topic can lose a whole level to the second check.
        const seen = done + skipped;
        const action = seen === total ? "Again" : seen ? "Continue" : "Start";
        return (
          <li key={l.id} className="flex items-center gap-4 py-4 last:pb-0">
            <span className="flex-1">
              <span className="block text-lg font-semibold">{l.label}</span>
              <span className="block text-[0.9375rem] text-muted tabular-nums">
                {seen ? `${done} of ${total} done${skipped ? `, ${skipped} skipped` : ""}` : `${total} questions`}
              </span>
            </span>
            <ButtonLink
              variant={l.id === current ? "primary" : "secondary"}
              href={practiceHref(topic.slug, l.id, action === "Continue" ? "continue" : undefined)}
              aria-label={`${action}: ${l.label} questions`}
            >
              {action}
            </ButtonLink>
          </li>
        );
      })}
    </ul>
  );
}
