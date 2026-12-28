"use client";

import { useEffect, useRef, useState } from "react";

/** Server-rendered HTML that may be wider than its column. It is a keyboard stop only while it really scrolls. */
export function ScrollBox({ html, label }: { html: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const sizes = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth + 1));
    sizes.observe(el);
    return () => sizes.disconnect();
  }, []);

  return (
    <div
      ref={box}
      {...(scrolls && { tabIndex: 0, role: "group", "aria-label": label })}
      className="overflow-x-auto overflow-y-hidden"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
