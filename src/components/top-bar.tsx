"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/topics", label: "Topics" },
];

export function TopBar() {
  const path = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="glass mx-auto flex h-14 max-w-6xl items-center gap-1 rounded-full pl-5 pr-1.5 shadow-lift">
        <Link href="/" className="mr-auto text-lg font-semibold tracking-tight">
          Aptitude
        </Link>
        <nav aria-label="Main" className="flex items-center">
          {links.map(({ href, label }) => {
            const current = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className="flex h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors hover:bg-ink/10 aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 sm:px-4"
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
