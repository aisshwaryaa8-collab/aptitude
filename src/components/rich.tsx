import { rich } from "@/lib/rich";

/** Text with $maths$ and **bold**. Use in server components only, so KaTeX stays out of the browser. */
export function Rich({ text, as: Tag = "p", className }: { text: string; as?: "p" | "span" | "div"; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: rich(text) }} />;
}
