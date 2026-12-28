"use client";

import { useEffect, useState } from "react";
import { isAiSlug } from "./ai/names";
import type { PracticeQuestion } from "./catalogue";

const cache = new Map<string, Promise<PracticeQuestion[]>>();

function load(slug: string) {
  let p = cache.get(slug);
  if (!p) {
    p = fetch(`/data/${isAiSlug(slug) ? "ai/" : ""}${encodeURIComponent(slug)}`).then((r) => {
      if (!r.ok) throw new Error(`${r.status}`);
      return r.json();
    });
    p.catch(() => cache.delete(slug)); // Allow another try later.
    cache.set(slug, p);
  }
  return p;
}

type State = { key: string; questions?: Map<string, PracticeQuestion>; failed?: boolean };

/** Loads every question of the given topics. `questions` is undefined while loading. */
export function useQuestions(slugs: string[]) {
  const key = [...new Set(slugs)].sort().join(",");
  const [state, setState] = useState<State>({ key: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    Promise.all(key ? key.split(",").map(load) : []).then(
      (lists) => live && setState({ key, questions: new Map(lists.flat().map((q) => [q.id, q])) }),
      () => live && setState({ key, failed: true }),
    );
    return () => {
      live = false;
    };
  }, [key, attempt]);

  // Keep showing what is loaded while a smaller or larger set comes in.
  return {
    questions: state.questions,
    failed: state.key === key && !!state.failed,
    retry: () => {
      setState({ key: "" });
      setAttempt((n) => n + 1);
    },
  };
}
