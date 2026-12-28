"use client";

import { ArrowRight } from "lucide-react";
import { nextInTopic, practiceHref, type CatalogueTopic } from "@/lib/stats";
import { LEVELS } from "@/lib/types";
import { useProgress } from "@/lib/use-progress";
import { ButtonLink } from "./ui";

/** The banner button. Follows the same "what's next" rule as Home and the level list. */
export function TopicStart({ topic }: { topic: CatalogueTopic }) {
  const progress = useProgress();
  const attempts = progress?.attempts ?? [];
  const next = nextInTopic(topic, attempts);
  const started = attempts.some((a) => a.topic === topic.slug);
  const level = next && LEVELS.find((l) => l.id === next.level)!.label;
  return (
    <ButtonLink
      variant="onMesh"
      className={`mt-7 tabular-nums ${progress ? "" : "until-saved"}`}
      href={next ? practiceHref(topic.slug, next.level, "continue") : practiceHref(topic.slug, topic.questions[0].level)}
    >
      {!next ? "Practise again" : started ? `Continue, ${level} ${next.position} of ${next.total}` : "Practise"}
      <ArrowRight className="size-5" aria-hidden />
    </ButtonLink>
  );
}
