"use client";

import { useSyncExternalStore } from "react";
import { getProgress, subscribe, type Progress } from "./progress";

const onServer = () => null;

/** Null until the browser has loaded the saved progress. */
export const useProgress = (): Progress | null => useSyncExternalStore(subscribe, getProgress, onServer);
