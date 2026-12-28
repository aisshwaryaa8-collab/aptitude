import { syllogisms } from "../../content/topics/syllogisms";
import type { Checks } from "./lib";

/**
 * Reads the statements from the question itself, then tries every possible
 * picture: each mix of groups a thing can belong to either has members or not.
 * Every named group has at least one member.
 */
type World = number[]; // Bitmasks of the group mixes that have members.
type Test = (w: World) => boolean;

function parse(text: string, groups: string[]): Test {
  const possible = /^It is possible that (.*)$/.exec(text);
  if (possible) throw new Error("Handled by the caller");
  const m = /^(All|No|Some|Only) (\w+) are (not )?(\w+)$/.exec(text[0].toUpperCase() + text.slice(1));
  if (!m) throw new Error(`Can't read "${text}"`);
  const bit = (g: string) => { if (!groups.includes(g)) groups.push(g); return 1 << groups.indexOf(g); };
  const a = bit(m[2]), b = bit(m[4]);
  if (m[1] === "All") return (w) => w.every((x) => !(x & a) || !!(x & b));
  if (m[1] === "Only") return (w) => w.every((x) => !(x & b) || !!(x & a));
  if (m[1] === "No") return (w) => w.every((x) => !(x & a) || !(x & b));
  return (w) => w.some((x) => !!(x & a) && !!(x & b) !== !!m[3]);
}

export function judge(statements: string[], conclusions: string[]): string {
  const groups: string[] = [];
  const given = statements.map((s) => parse(s, groups));
  const want = conclusions.map((c) => { const p = /^It is possible that (.*)$/.exec(c); return { maybe: !!p, test: parse(p ? p[1] : c, groups) }; });
  const mixes = Array.from({ length: (1 << groups.length) - 1 }, (_, i) => i + 1);
  const seen = want.map(() => ({ yes: 0, no: 0 }));
  let exactlyOne = true, worlds = 0;
  for (let k = 1; k < 2 ** mixes.length; k++) {
    const w = mixes.filter((_, i) => k & (1 << i));
    if (!groups.every((_, g) => w.some((x) => x & (1 << g))) || !given.every((t) => t(w))) continue;
    worlds++;
    const r = want.map((c, i) => { const v = c.test(w); seen[i][v ? "yes" : "no"]++; return v; });
    if (r[0] === r[1]) exactlyOne = false;
  }
  if (!worlds) throw new Error("The statements contradict each other");
  const [i, ii] = want.map((c, n) => (c.maybe ? seen[n].yes > 0 : seen[n].no === 0));
  if (i && ii) return "Both conclusions follow";
  if (i) return "Only conclusion I follows";
  if (ii) return "Only conclusion II follows";
  return exactlyOne ? "Either conclusion I or II follows" : "Neither conclusion follows";
}

const read = (id: string) => {
  const [statements, ...conclusions] = syllogisms.questions.find((x) => x.id === id)!.given!.passage!.map((p) => p.replace(/^\*\*.*?\*\* /, ""));
  const split = (t: string) => t.split(/\.\s*/).filter(Boolean);
  return judge(split(statements), conclusions.flatMap(split));
};

export const checks: Checks = Object.fromEntries(["e", "m", "h"].flatMap((l) => [1, 2, 3, 4, 5].map((n) => [`sy-${l}${n}`, () => read(`sy-${l}${n}`)])));
