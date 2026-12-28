"use client";

import { useEffect, useRef, useState } from "react";

/** Links to the parts of a lesson. A single row that stays in view on phones, a side list on desktop. */
export function SectionNav({ parts }: { parts: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(parts[0].id);
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // The part crossing a line just under the bars is the one being read.
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-30% 0px -69% 0px" },
    );
    parts.forEach((p) => seen.observe(document.getElementById(p.id)!));
    return () => seen.disconnect();
  }, [parts]);

  useEffect(() => {
    const list = row.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && link) list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2 });
  }, [current]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-18 z-30 min-w-0 rounded-full border border-control-line bg-surface p-1.5 shadow-lift lg:top-24 lg:self-start lg:rounded-card lg:border-0 lg:p-3"
    >
      <ul
        ref={row}
        className="relative flex overflow-x-auto rounded-full [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:rounded-none"
      >
        {parts.map((p) => (
          <li key={p.id} className="shrink-0">
            <a
              href={`#${p.id}`}
              aria-current={current === p.id ? "location" : undefined}
              className="flex min-h-11 items-center rounded-full px-4 font-medium text-muted -outline-offset-2 transition-colors hover:text-ink aria-[current]:bg-sunken aria-[current]:text-ink"
            >
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
