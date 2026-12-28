import Link from "next/link";
import { anchor } from "@/lib/anchor";
import type { PracticeQuestion } from "@/lib/catalogue";
import { topicHref } from "@/lib/stats";
import { Html } from "./ui";

/** Why it went wrong, the steps and the fastest method. Shared by practice and the score card. */
export function Solution({
  question: q,
  picked,
  correct,
  heading: H = "h3",
}: {
  question: PracticeQuestion;
  /** Index of the chosen option as written. Null if skipped or not known. */
  picked: number | null;
  correct: boolean;
  heading?: "h3" | "h4";
}) {
  return (
    <>
      {!correct && q.trap && (
        <p className="mt-3 max-w-[65ch]">
          {/* Only the option it is about gets the plain explanation. */}
          {picked !== q.trap.option && <strong className="font-semibold">Common mistake: </strong>}
          <Html html={q.trap.html} />
        </p>
      )}
      <H className="mt-7 text-lg font-semibold">Steps</H>
      <ol className="mt-2 grid max-w-[65ch] list-decimal gap-2.5 pl-5 marker:font-medium">
        {q.steps.map((s, i) => (
          <li key={i} className="pl-1">
            <Html html={s} />
          </li>
        ))}
      </ol>
      <div className="mt-7 rounded-inner bg-accent-soft p-5">
        <H className="text-lg font-semibold">Fastest in the exam hall</H>
        <Html html={q.fastest} className="mt-1.5 block max-w-[62ch]" />
      </div>
      {!correct && (
        <p className="mt-4">
          <Link href={`${topicHref(q.topic)}#${anchor(q.lesson)}`} className="link inline-flex min-h-11 items-center">
            Read the lesson: {q.lesson}
          </Link>
        </p>
      )}
    </>
  );
}
