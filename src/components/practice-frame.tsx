import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Gradient band with a way back, shared by every practice screen. */
export function PracticeFrame({ back, children }: { back: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <div className="relative px-4 pt-20 sm:px-6 sm:pt-28">
      <div className="mesh absolute inset-x-0 top-0 h-80" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <Link
          href={back.href}
          className="-ml-1 inline-flex min-h-11 items-center gap-2 font-medium text-white underline-offset-4 hover:underline focus-visible:outline-white"
        >
          <ArrowLeft className="size-5" aria-hidden /> {back.label}
        </Link>
        {children}
      </div>
    </div>
  );
}

/** Same size as a question, so nothing jumps when it arrives. */
export function PracticeSkeleton({ message = "Loading questions" }: { message?: string }) {
  return (
    <div role="status">
      <p className="mt-1 flex min-h-12 items-center text-xl font-semibold text-white sm:text-2xl">{message}</p>
      <div className="mt-4 h-[28rem] rounded-card bg-surface shadow-lift" />
    </div>
  );
}
