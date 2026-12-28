"use client";

import { levelDone, type CatalogueTopic } from "@/lib/stats";
import { LEVELS } from "@/lib/types";
import { useProgress } from "@/lib/use-progress";
import { ButtonLink } from "./ui";

export function LevelList({ topic }: { topic: CatalogueTopic }) {
  const attempts = useProgress()?.attempts ?? [];
  const levels = LEVELS.map((l) => ({ ...l, ...levelDone(topic, l.id, attempts) }));
  const current = levels.find((l) => l.done < l.total) ?? levels[0];
  return (
    <ul className="mt-4 divide-y divide-line">
      {levels.map((l) => {
        const action = l.done === l.total ? "Again" : l.done ? "Continue" : "Start";
        // Skips leave gaps, so "Continue" opens the first question without an answer.
        const seen = new Set(attempts.filter((a) => a.result !== "skipped").map((a) => a.q));
        const at = topic.questions.filter((q) => q.level === l.id).findIndex((q) => !seen.has(q.id));
        return (
          <li key={l.id} className="flex items-center gap-4 py-4 last:pb-0">
            <span className="flex-1">
              <span className="block text-lg font-semibold">{l.label}</span>
              <span className="block text-[0.9375rem] text-muted tabular-nums">
                {l.done ? `${l.done} of ${l.total} done` : `${l.total} questions`}
              </span>
            </span>
            <ButtonLink
              variant={l.id === current.id ? "primary" : "secondary"}
              href={`/topics/${topic.slug}/practice/${l.id}${at > 0 ? `?from=${at + 1}` : ""}`}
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
