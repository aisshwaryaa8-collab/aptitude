import katex from "katex";

export const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Renders TeX to HTML. Throws on invalid TeX, so mistakes fail the build. */
export const math = (tex: string, displayMode = false) =>
  katex.renderToString(tex, { displayMode, throwOnError: true, strict: "error" });

/** Turns `$maths$` and `**bold**` into HTML. Everything else is escaped. Server only. */
export function rich(text: string): string {
  const parts = text.split("$");
  if (parts.length % 2 === 0) throw new Error(`Unbalanced $ in: ${text}`);
  return parts
    .map((part, i) => {
      if (i % 2 === 1) return math(part);
      return escape(part);
    })
    .join("")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
