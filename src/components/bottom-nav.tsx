"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, ChartNoAxesColumn, House, LibraryBig } from "lucide-react";
import { isCurrent, links } from "./nav-links";

const icons = { "/": House, "/topics": LibraryBig, "/solve": Calculator, "/progress": ChartNoAxesColumn };

/** Phones only. Hidden while practising, where the answer bar takes its place. */
export function BottomNav() {
  const path = usePathname();
  if (path === "/retry" || path.includes("/practice/")) return null;
  return (
    <>
      <div className="h-20 sm:hidden" aria-hidden />
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden"
      >
        <ul className="grid grid-cols-4">
          {links.map(({ href, label }) => {
            const Icon = icons[href];
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isCurrent(path, href) ? "page" : undefined}
                  className="group flex h-16 flex-col items-center justify-center gap-0.5 text-[0.8125rem] font-medium text-muted -outline-offset-4 aria-[current=page]:text-ink"
                >
                  <span className="grid h-7 w-14 place-items-center rounded-full transition-colors group-aria-[current=page]:bg-accent-soft">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
