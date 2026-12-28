import type { Topic } from "../../src/lib/types";
import type { Checks } from "./lib";

/**
 * Runs the pseudocode a question shows and returns what it prints. Numbers
 * become BigInt, so `div` drops the remainder and the precedence of the
 * operators is the usual one.
 */
export function run(code: string): string {
  const lines = code.split("\n").map((l) => l.replace(/\/\/.*$/, "").trim()).filter(Boolean);
  const expr = (e: string) =>
    e.split(/("[^"]*")/).map((part, i) => (i % 2 ? part : part
      .replace(/\bdiv\b/g, "/").replace(/\bmod\b/g, "%").replace(/\band\b/g, "&&").replace(/\bor\b/g, "||").replace(/\bnot\b/g, "!")
      .replace(/\b(\d+)\b/g, "$1n"))).join("");
  const assigned = (l: string) => /^(\w+) = /.exec(l)?.[1] ?? /^for (\w+) = /.exec(l)?.[1];

  const globals = new Set<string>(), locals: Set<string>[] = [];
  let inside = false;
  for (const l of lines) {
    if (l.startsWith("function ")) { inside = true; locals.push(new Set()); }
    else if (l === "end function") inside = false;
    else if (assigned(l)) (inside ? locals.at(-1)! : globals).add(assigned(l)!);
  }

  let f = 0;
  const js = lines.map((l) => {
    let m: RegExpExecArray | null;
    if ((m = /^function (\w+)\((.*)\)$/.exec(l))) {
      const params = m[2].split(",").map((p) => p.trim());
      const own = [...locals[f++]].filter((v) => !globals.has(v) && !params.includes(v));
      return `function ${m[1]}(${params}) { tick(); ${own.length ? `let ${own};` : ""}`;
    }
    if (/^end (function|for|while|if)$/.test(l)) return "}";
    if ((m = /^if (.*) then$/.exec(l))) return `if (${expr(m[1])}) {`;
    if ((m = /^else if (.*) then$/.exec(l))) return `} else if (${expr(m[1])}) {`;
    if (l === "else") return "} else {";
    if ((m = /^for (\w+) = (.*) to (.*)$/.exec(l))) return `for (${m[1]} = ${expr(m[2])}; ${m[1]} <= ${expr(m[3])}; ${m[1]}++) { tick();`;
    if ((m = /^while (.*)$/.exec(l))) return `while (${expr(m[1])}) { tick();`;
    if (l === "repeat") return "do { tick();";
    if ((m = /^until (.*)$/.exec(l))) return `} while (!(${expr(m[1])}));`;
    if ((m = /^print (.*)$/.exec(l))) return `print(${expr(m[1])});`;
    if (/^(return .*|break|continue|\w+(\[.*?\])? = .*|\w+\(.*\))$/.test(l)) return `${expr(l)};`;
    throw new Error(`Can't read the line "${l}"`);
  }).join("\n");

  const out: string[] = [];
  let ticks = 0;
  const print = (...xs: unknown[]) => out.push(...xs.map((x) => (Array.isArray(x) ? x.join(" ") : String(x))));
  const tick = () => { if (++ticks > 10000) throw new Error("The code never stops"); };
  new Function("print", "tick", `${globals.size ? `let ${[...globals]};` : ""}\n${js}`)(print, tick);
  return out.join(" ");
}

/** A check for every question in the topic, and an immediate check of the worked examples. */
export function byRunning(topic: Topic): Checks {
  for (const e of topic.examples) {
    if (e.given?.code && run(e.given.code) !== e.answer) throw new Error(`Example prints "${run(e.given.code)}", not "${e.answer}"`);
  }
  return Object.fromEntries(topic.questions.map((q) => [q.id, () => { const out = run(q.given!.code!); return /^\d+$/.test(out) ? Number(out) : out; }]));
}
