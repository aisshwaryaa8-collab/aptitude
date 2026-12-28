"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { setShowTimer } from "@/lib/progress";
import { clock } from "@/lib/stats";
import type { Stopwatch } from "@/lib/stopwatch";

/**
 * Counts down from the target, then up as "over". It never locks the question.
 * Hiding it only hides the clock: time is still kept for the progress page.
 */
export function Timer({
  stopwatch,
  target,
  finalMs,
  show,
}: {
  stopwatch: Stopwatch;
  target: number;
  /** Set once the question is answered. */
  finalMs: number | null;
  show: boolean;
}) {
  const [live, setLive] = useState(() => stopwatch.read());
  const running = finalMs === null && show;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLive(stopwatch.read()), 250);
    return () => clearInterval(id);
  }, [running, stopwatch]);

  const elapsed = finalMs ?? live;
  const over = elapsed >= target;
  const left = Math.ceil((target - elapsed) / 1000) * 1000;

  return (
    <div className="glass flex h-12 shrink-0 items-center rounded-full pl-5 pr-0.5 text-ink shadow-lift">
      {show ? (
        <>
          <span role="timer" className={`text-lg font-semibold tabular-nums ${over ? "text-wrong-on-glass" : ""}`}>
            {finalMs !== null ? clock(finalMs) : over ? `+${clock(elapsed - target)}` : clock(left)}
          </span>
          <span className="ml-1.5 text-[0.9375rem]">{finalMs !== null ? "taken" : over ? "over" : "left"}</span>
        </>
      ) : (
        <span className="text-[0.9375rem]">Timer</span>
      )}
      <button
        type="button"
        onClick={() => setShowTimer(!show)}
        aria-label={show ? "Hide timer" : "Show timer"}
        className="ml-1 grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/10"
      >
        {show ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
      </button>
      <span role="status" className="sr-only">
        {show && over && finalMs === null ? "Target time is up. You can still answer." : ""}
      </span>
    </div>
  );
}
