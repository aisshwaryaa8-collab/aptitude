"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getProgress, subscribe, type Progress } from "./progress";
import type { CatalogueTopic } from "./stats";

const onServer = () => null;

/** Null until the browser has loaded the saved progress. */
export const useProgress = (): Progress | null => useSyncExternalStore(subscribe, getProgress, onServer);

/** The built-in topics plus any AI topics practised in this browser. */
export function useCatalogue(builtIn: CatalogueTopic[]) {
  const mine = useProgress()?.topics;
  return useMemo(() => [...builtIn, ...(mine ?? [])], [builtIn, mine]);
}
