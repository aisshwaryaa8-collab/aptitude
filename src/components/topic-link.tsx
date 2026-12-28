"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

/** One row in a list of topics. Loads its page ahead only when someone points at it, touches it or tabs to it. */
export function TopicLink({ href, title, note }: { href: string; title: string; note?: string }) {
  const [near, setNear] = useState(false);
  const soon = () => setNear(true);
  return (
    <Link
      href={href}
      prefetch={near ? null : false}
      onMouseEnter={soon}
      onTouchStart={soon}
      onFocus={soon}
      className="group flex min-h-16 flex-wrap items-center gap-x-3 py-2"
    >
      {/* The title takes the spare width. When text is enlarged, the note drops to its own line. */}
      <span className="max-w-full grow-999 basis-24 wrap-break-word text-lg font-semibold">{title}</span>
      <span className="flex grow items-center justify-between gap-3">
        <span className="text-[0.9375rem] text-muted tabular-nums">{note}</span>
        <ArrowRight className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
