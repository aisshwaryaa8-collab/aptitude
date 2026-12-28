import Link from "next/link";
import type { ComponentProps } from "react";

const pill =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-[min(1.5rem,6vw)] text-base font-medium transition-[background-color,opacity] duration-200";

export const buttonStyles = {
  primary: `${pill} bg-action text-on-action hover:opacity-85 disabled:cursor-not-allowed disabled:bg-sunken disabled:text-muted disabled:opacity-100`,
  secondary: `${pill} border border-control-line bg-surface text-ink hover:bg-sunken disabled:cursor-not-allowed disabled:border-line disabled:text-muted disabled:hover:bg-surface`,
  plain: `${pill} hover:bg-sunken`,
  /** For use on the gradient, in either theme. */
  onMesh: `${pill} bg-white text-[#0b0f0d] hover:bg-white/85`,
};

type Variant = { variant?: keyof typeof buttonStyles };

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link {...props} className={`${buttonStyles[variant]} ${className}`} />;
}

export function Button({ variant = "primary", className = "", type = "button", ...props }: ComponentProps<"button"> & Variant) {
  return <button {...props} type={type} className={`${buttonStyles[variant]} ${className}`} />;
}

export function Card({ className = "", ...props }: ComponentProps<"section">) {
  return <section {...props} className={`rounded-card bg-surface p-5 text-ink shadow-lift sm:p-8 ${className}`} />;
}

/** HTML that was already rendered on the server by `rich()`. */
export const Html = ({ html, className }: { html: string; className?: string }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
);
