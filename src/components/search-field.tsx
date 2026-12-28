import { Search } from "lucide-react";
import type { ComponentProps } from "react";

export function SearchField(props: ComponentProps<"input">) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
      <input
        type="search"
        name="q"
        autoComplete="off"
        aria-label="Search topics"
        placeholder="Search topics"
        {...props}
        className="h-14 w-full rounded-full border border-control-line bg-surface pl-13 pr-5 text-base text-ink placeholder:text-muted"
      />
    </div>
  );
}
