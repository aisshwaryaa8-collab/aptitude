import { escape, rich } from "./rich";
import type { Given } from "./types";

/** HTML for what a question gives before asking. Server only, like `rich()`. Styled by `.given`. */
export function givenHtml({ passage, lines, table, code }: Given): string {
  const cells = (tag: string, row: string[]) => row.map((c) => `<${tag}>${rich(c)}</${tag}>`).join("");
  return [
    ...(passage ?? []).map((p) => `<p>${rich(p)}</p>`),
    lines ? `<ul>${lines.map((l) => `<li>${rich(l)}</li>`).join("")}</ul>` : "",
    table
      ? `<div class="scroll" tabindex="0" role="region" aria-label="${escape(table.caption)}"><table><caption>${rich(table.caption)}</caption><thead><tr>${cells("th", table.head)}</tr></thead><tbody>${table.rows
          .map(([first, ...rest]) => `<tr><th scope="row">${rich(first)}</th>${cells("td", rest)}</tr>`)
          .join("")}</tbody></table></div>`
      : "",
    code ? `<pre tabindex="0" role="group" aria-label="Code"><code>${escape(code)}</code></pre>` : "",
  ].join("");
}
