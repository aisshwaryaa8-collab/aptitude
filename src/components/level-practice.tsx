"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { PracticeSet } from "./practice-set";

/** Starts at ?from=3 when "Continue" links into the middle of a level. */
export function LevelPractice(props: Omit<ComponentProps<typeof PracticeSet>, "startAt">) {
  const from = Number(useSearchParams().get("from"));
  const valid = Number.isInteger(from) && from >= 1 && from <= props.questions.length;
  return <PracticeSet {...props} startAt={valid ? from - 1 : 0} />;
}
