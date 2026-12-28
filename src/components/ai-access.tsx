"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { resetTime, saveOwnKey, useAiStatus, useOwnKey, type AiFailure } from "@/lib/ai-client";
import { Button } from "./ui";

/** "4 of 5 left today", or whose key is in use. */
export function Remaining() {
  const own = useOwnKey();
  const status = useAiStatus();
  const text = own
    ? "Using your own Gemini key"
    : !status
      ? ""
      : !status.available
        ? "AI is off right now"
        : status.left
          ? `${status.left} of ${status.limit} left today`
          : `None left. More ${resetTime(status.resetsAt)}`;
  return <span className="min-h-6 text-[0.9375rem] text-muted tabular-nums">{text}</span>;
}

/** What stopped a request and what to do next. */
export function AiProblem({ error, className = "" }: { error: AiFailure; className?: string }) {
  const own = useOwnKey();
  const suggestKey = !own && ["limit", "quota", "off", "key"].includes(error.code);
  return (
    <div role="alert" className={`rounded-inner bg-wrong-soft px-5 py-4 text-ink ${className}`}>
      <p className="font-medium">
        {error.message}
        {error.resetsAt && ` The count starts again ${resetTime(error.resetsAt)}.`}
      </p>
      {suggestKey && <p className="mt-1">You can carry on now with your own free Gemini key. The built-in topics have no limit.</p>}
    </div>
  );
}

/** Lets a visitor use their own key instead of the shared one. */
export function OwnKey({ open, className = "" }: { open?: boolean; className?: string }) {
  const saved = useOwnKey();
  const [value, setValue] = useState("");
  const [problem, setProblem] = useState("");

  function save(e: React.FormEvent) {
    e.preventDefault();
    const key = value.trim();
    if (!/^[\w.-]{20,200}$/.test(key)) return setProblem("That doesn’t look like a Gemini key. Copy the whole key and paste it again.");
    saveOwnKey(key);
    setValue("");
    setProblem("");
  }

  return (
    <details className={`group ${className}`} open={open || undefined}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-medium [&::-webkit-details-marker]:hidden">
        Use my own Gemini key
        <ChevronDown className="size-5 text-muted transition-transform duration-200 group-open:rotate-180" aria-hidden />
      </summary>
      <div className="max-w-[60ch] pb-1">
        <p className="text-muted">
          Your key is kept in this browser only. It is sent with each AI request to this site’s server, which passes it to
          Google and doesn’t store or log it. Your own requests don’t count towards the daily limit here.
        </p>
        {saved ? (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <p className="font-medium">Your key is in use.</p>
            <Button variant="secondary" onClick={() => saveOwnKey("")}>Remove key</Button>
          </div>
        ) : (
          <form onSubmit={save} className="mt-4">
            <label htmlFor="own-key" className="font-medium">Gemini key</label>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <input
                id="own-key"
                type="password"
                autoComplete="off"
                spellCheck={false}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                aria-describedby="own-key-help"
                aria-invalid={!!problem}
                className="h-12 min-w-0 flex-[1_1_14rem] rounded-full border border-control-line bg-surface px-5 text-base text-ink"
              />
              <Button type="submit" variant="secondary" disabled={!value.trim()}>Save key</Button>
            </div>
            <p id="own-key-help" className="mt-2 text-[0.9375rem] text-muted">
              {problem ? <span className="font-medium text-wrong">{problem}</span> : (
                <>
                  Get one free at{" "}
                  <a className="link" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">Google AI Studio</a>.
                  Don’t save it on a shared computer.
                </>
              )}
            </p>
          </form>
        )}
      </div>
    </details>
  );
}
