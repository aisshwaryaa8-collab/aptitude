import Link from "next/link";
import type { ComponentProps } from "react";
import { rich } from "@/lib/rich";

const pill =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-[background-color,opacity,box-shadow] duration-200";

export const buttonStyles = {
  primary: `${pill} bg-action text-on-action hover:opacity-85 disabled:cursor-not-allowed disabled:bg-sunken disabled:text-muted disabled:opacity-100`,
  secondary: `${pill} border border-control-line bg-surface text-ink hover:bg-sunken`,
  /** For use on the gradient, in either theme. */
  onMesh: `${pill} bg-white text-[#0b0f0d] hover:bg-white/85`,
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles }) {
  return <Link {...props} className={`${buttonStyles[variant]} ${className}`} />;
}

export function Card({ className = "", ...props }: ComponentProps<"section">) {
  return <section {...props} className={`rounded-card bg-surface p-5 shadow-lift sm:p-8 ${className}`} />;
}

/** Text with $maths$ and **bold**, rendered on the server. */
export function Rich({ text, as: Tag = "p", className }: { text: string; as?: "p" | "span" | "div"; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: rich(text) }} />;
}
