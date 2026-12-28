"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { postAi, type AiFailure } from "@/lib/ai-client";
import { AiProblem, OwnKey } from "./ai-access";
import { Button, ButtonLink, Card } from "./ui";

const Banner = ({ children }: { children: React.ReactNode }) => (
  <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
    <h1 className="mx-auto max-w-6xl text-4xl font-semibold sm:text-5xl">{children}</h1>
  </div>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <div className="px-4 pb-20 sm:px-6">
    <Card className="mx-auto -mt-14 max-w-6xl">{children}</Card>
  </div>
);

/** Asks every few seconds until the topic is ready, then shows it. */
export function TopicWaiting({ slug, checking: start }: { slug: string; checking: boolean }) {
  const router = useRouter();
  const [checking, setChecking] = useState(start);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let live = true;
    const look = async () => {
      let state: { status?: string; checking?: boolean } | null = null;
      try {
        state = await (await fetch(`/api/ai/topics/${slug}`)).json();
      } catch {}
      if (!live) return;
      setLost(!state?.status);
      if (state?.status === "working") setChecking(!!state.checking);
      else if (state?.status) return router.refresh();
      timer = setTimeout(look, 4000);
    };
    timer = setTimeout(look, 4000);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [slug, router]);

  const steps = [
    { text: "Writing the lesson and questions", state: checking ? "done" : "now" },
    { text: "Answering every question again with a second AI model", state: checking ? "now" : "next" },
  ];
  return (
    <>
      <Banner>Making your topic</Banner>
      <Body>
        <ol className="grid gap-3" role="status">
          {steps.map((s) => (
            <li key={s.text} className={`flex items-center gap-3 text-lg ${s.state === "next" ? "text-muted" : "font-semibold"}`}>
              <span
                aria-hidden
                className={`size-3 shrink-0 rounded-full ${s.state === "done" ? "bg-accent" : s.state === "now" ? "animate-pulse bg-accent motion-reduce:animate-none" : "border border-control-line"}`}
              />
              {s.text}
              {s.state === "done" && <span className="font-normal text-muted">Done</span>}
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[60ch] text-muted">
          {lost
            ? "The site isn’t answering just now. This page keeps trying."
            : "This can take a few minutes. You can leave: the topic will be on the Topics page when it’s ready."}
        </p>
        <ButtonLink href="/topics" variant="secondary" className="mt-6">Back to topics</ButtonLink>
      </Body>
    </>
  );
}

export function TopicFailed({ name, message, final }: { name: string; message: string; /** Trying again would not help. */ final: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AiFailure | null>(null);

  async function again() {
    setBusy(true);
    setError(null);
    const r = await postAi("/api/ai/topics", { name });
    setBusy(false);
    if (r.ok) router.refresh();
    else setError(r.error);
  }
  return (
    <>
      <Banner>{name}</Banner>
      <Body>
        <h2 className="text-2xl font-semibold">{final ? "This topic can’t be made" : "This topic isn’t ready"}</h2>
        <p className="mt-2 max-w-[60ch]">{message}</p>
        {error && <AiProblem error={error} className="mt-5" />}
        <div className="mt-6 flex flex-wrap gap-3">
          {!final && <Button onClick={again} disabled={busy}>{busy ? "Starting" : "Try again"}</Button>}
          <ButtonLink href="/topics" variant={final ? "primary" : "secondary"}>Back to topics</ButtonLink>
        </div>
        {!final && <OwnKey className="mt-4" />}
      </Body>
    </>
  );
}
