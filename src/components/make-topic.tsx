"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { postAi, useAiStatus, useOwnKey, type AiFailure } from "@/lib/ai-client";
import { MAX_NAME, topicSlug } from "@/lib/ai/names";
import { AiProblem, OwnKey, Remaining } from "./ai-access";
import { Button } from "./ui";

/** Offers to write a topic the site doesn't have. */
export function MakeTopic({ name }: { name: string }) {
  const router = useRouter();
  const own = useOwnKey();
  const status = useAiStatus();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AiFailure | null>(null);
  if (!topicSlug(name) || name.length > MAX_NAME) return null;
  const none = !own && status !== null && (!status.available || status.left === 0);

  async function make() {
    setBusy(true);
    setError(null);
    const r = await postAi<{ slug: string }>("/api/ai/topics", { name });
    if (r.ok) return router.push(`/ai/${r.data.slug}`);
    setBusy(false);
    setError(r.error);
  }

  return (
    <section aria-labelledby="make-title" className="mt-6 rounded-inner bg-sunken p-5 sm:p-6">
      <h2 id="make-title" className="text-xl font-semibold wrap-anywhere">Make “{name}” with AI</h2>
      <p className="mt-2 max-w-[60ch] text-muted">
        AI writes a short lesson and up to 15 questions, and a second AI model checks every answer. Everyone can then use the topic. It takes a few minutes.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button onClick={make} disabled={busy || none}>{busy ? "Starting" : "Make this topic"}</Button>
        <Remaining />
      </div>
      {error && <AiProblem error={error} className="mt-5" />}
      <OwnKey className="mt-3" />
    </section>
  );
}
