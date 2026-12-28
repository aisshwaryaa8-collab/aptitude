"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, CircleCheck, TriangleAlert } from "lucide-react";
import { postAi, useAiStatus, useOwnKey, type AiFailure } from "@/lib/ai-client";
import { MAX_QUESTION } from "@/lib/ai/names";
import { AiProblem, OwnKey, Remaining } from "./ai-access";
import { Button, Card, Html } from "./ui";

/** Text fields hold HTML rendered on the server. */
type Solved = {
  kind: "solved";
  check: "agree" | "disagree" | "missing";
  answer: string;
  other: string | null;
  steps: string[];
  shortcut: string | null;
  slip: boolean;
};
type Reply = Solved | { kind: "unsolvable"; problem: string | null };

const MIN = 10;

export function SolveForm() {
  const own = useOwnKey();
  const status = useAiStatus();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AiFailure | null>(null);
  const [reply, setReply] = useState<{ question: string; data: Reply } | null>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const none = !own && status !== null && (!status.available || status.left === 0);

  useEffect(() => {
    if (!reply) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  }, [reply]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const question = text.trim();
    if (busy || question.length < MIN) return;
    setBusy(true);
    setError(null);
    setReply(null);
    const r = await postAi<Reply>("/api/ai/solve", { question });
    setBusy(false);
    if (r.ok) setReply({ question, data: r.data });
    else setError(r.error);
  }

  return (
    <div className="mx-auto -mt-14 grid max-w-3xl gap-6">
      <Card aria-label="Your question">
        <form onSubmit={submit}>
          <label htmlFor="question" className="text-xl font-semibold">Your question</label>
          <textarea
            id="question"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) e.currentTarget.form?.requestSubmit();
            }}
            maxLength={MAX_QUESTION}
            rows={6}
            aria-describedby="question-help"
            placeholder="Paste or type one question, with its options if it has any."
            className="mt-3 block min-h-40 w-full resize-y rounded-inner border border-control-line bg-surface px-4 py-3 text-lg leading-relaxed text-ink [field-sizing:content] placeholder:text-muted"
          />
          <p id="question-help" className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted">
            Leave out names, phone numbers and other personal details. Google may use questions sent through free keys to improve its products.
            {text.length > MAX_QUESTION - 200 && ` ${MAX_QUESTION - text.length} characters left.`}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button type="submit" disabled={busy || none || text.trim().length < MIN}>{busy ? "Solving" : "Solve"}</Button>
            <Remaining />
          </div>
        </form>
        <OwnKey className="mt-3" />
      </Card>

      {busy && (
        <Card role="status">
          <p className="flex items-center gap-3 text-lg font-semibold">
            <span aria-hidden className="size-3 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
            Two AI models are solving it separately
          </p>
          <p className="mt-2 text-muted">This can take up to two minutes. Keep this page open.</p>
        </Card>
      )}
      {error && <AiProblem error={error} />}
      {reply && <Result heading={result} question={reply.question} data={reply.data} />}
    </div>
  );
}

function Result({ heading, question, data }: { heading: React.RefObject<HTMLHeadingElement | null>; question: string; data: Reply }) {
  if (data.kind === "unsolvable")
    return (
      <Card>
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-semibold outline-none">This can’t be solved as written</h2>
        <p className="mt-2 max-w-[62ch]">
          {data.problem ? <Html html={data.problem} /> : "It doesn’t read as one question with a definite answer."}
        </p>
        <p className="mt-2 max-w-[62ch] text-muted">Check that the whole question is there, including any numbers and options.</p>
      </Card>
    );

  const { check } = data;
  const label = {
    agree: { title: "AI-generated, two checks agree", text: "Two AI models solved this separately and got the same answer. That makes a mistake less likely, not impossible." },
    disagree: { title: "AI-generated, the two checks disagree", text: "At least one of these is wrong, or the question is unclear. Work it out yourself before trusting either." },
    missing: { title: "AI-generated, not double-checked", text: "The second check couldn’t run, so only one AI model solved this. Treat the answer with care." },
  }[check];
  const good = check === "agree" && !data.slip;
  const Icon = good ? CircleCheck : TriangleAlert;

  return (
    <Card aria-label="Answer">
      <div className={`rounded-inner px-5 py-4 ${good ? "bg-accent-soft" : "bg-wrong-soft"}`}>
        <p className="flex items-start gap-2.5 font-semibold">
          <Icon className={`mt-0.5 size-5 shrink-0 ${good ? "text-accent" : "text-wrong"}`} aria-hidden /> {label.title}
        </p>
        <p className="mt-1 max-w-[62ch]">{label.text}</p>
        {data.slip && <p className="mt-1 max-w-[62ch]">The site also found a sum in the steps that doesn’t add up.</p>}
      </div>

      {check === "disagree" ? (
        <>
          <h2 ref={heading} tabIndex={-1} className="mt-6 text-2xl font-semibold outline-none">Two different answers</h2>
          <dl className="mt-3 grid gap-3">
            {[["First check", data.answer], ["Second check", data.other ?? "No definite answer"]].map(([name, html]) => (
              <div key={name}>
                <dt className="text-muted">{name}</dt>
                <dd className="text-xl font-semibold wrap-anywhere"><Html html={html} /></dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <h2 ref={heading} tabIndex={-1} className="mt-6 text-2xl font-semibold wrap-anywhere outline-none">
          Answer: <Html html={data.answer} />
        </h2>
      )}

      {data.steps.length > 0 && (
        <>
          <h3 className="mt-7 text-lg font-semibold">{check === "disagree" ? "Steps from the first check" : "Steps"}</h3>
          <ol className="mt-2 grid max-w-[65ch] list-decimal gap-2.5 pl-5 marker:font-medium">
            {data.steps.map((s, i) => (
              <li key={i} className="pl-1">
                <div className="overflow-x-auto overflow-y-hidden"><Html html={s} /></div>
              </li>
            ))}
          </ol>
          <div className="mt-7 rounded-inner bg-sunken p-5">
            <h3 className="text-lg font-semibold">Shortcut</h3>
            <div className="mt-1.5 max-w-[62ch]">
              {data.shortcut ? <Html html={data.shortcut} /> : "None that beats the steps above."}
            </div>
          </div>
        </>
      )}
      <details className="group mt-5">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium [&::-webkit-details-marker]:hidden">
          Question that was solved
          <ChevronDown className="size-5 text-muted transition-transform duration-200 group-open:rotate-180" aria-hidden />
        </summary>
        <p className="mt-1 max-w-[65ch] whitespace-pre-line text-muted wrap-anywhere">{question}</p>
      </details>
    </Card>
  );
}
