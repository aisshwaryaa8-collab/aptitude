import { series } from "../../content/topics/series";
import { div, eq, mul, one, range, type Checks } from "./lib";
import type { Fraction } from "../../src/lib/exact/fraction";

/** The terms exactly as the question shows them. */
const shown = (id: string) => series.questions.find((x) => x.id === id)!.text.replace(/^.*[:?] /, "").replace(", ?", "").split(", ");
type N = number | Fraction;

/** Builds the series from a rule, insists it gives every term shown, and returns the next one. */
function next(id: string, term: (i: number, before: N) => N): N {
  const terms = shown(id).map(Number);
  let v: N = terms[0];
  for (let i = 1; i <= terms.length; i++) {
    v = term(i, v);
    if (i < terms.length && !eq(v, terms[i])) throw new Error(`Rule breaks at term ${i + 1}`);
  }
  return v;
}
const n = (x: N) => Number(typeof x === "number" ? x : Number(x.n) / Number(x.d));
const code = (c: string) => c.charCodeAt(0) - 64;
const letter = (k: number) => String.fromCharCode(64 + k);
function nextLetters(id: string, term: (i: number) => string) {
  const terms = shown(id);
  terms.forEach((t, i) => { if (term(i) !== t) throw new Error(`Rule breaks at term ${i + 1}`); });
  return term(terms.length);
}
const primes = range(2, 100).filter((p) => range(2, p - 1).every((d) => p % d));

export const checks: Checks = {
  "se-e1": () => next("se-e1", (_, v) => n(v) + 5),
  "se-e2": () => next("se-e2", (_, v) => n(v) * 3),
  "se-e3": () => next("se-e3", (i) => (i + 1) ** 2),
  "se-e4": () => nextLetters("se-e4", (i) => letter(2 + 2 * i)),
  "se-e5": () => next("se-e5", (_, v) => div(v, 2)),
  "se-m1": () => next("se-m1", (i) => 2 ** (i + 2) - 1),
  "se-m2": () => next("se-m2", (i) => (i + 1) ** 2 + 1),
  "se-m3": () => nextLetters("se-m3", (i) => letter(1 + i) + letter(27 - code(letter(1 + i)))),
  "se-m4": () => next("se-m4", (i, v) => n(v) + i * i),
  "se-m5": () => next("se-m5", (i, v) => n(v) + (i % 2 ? 3 : -1)),
  "se-h1": () => { const t = shown("se-h1").map(Number); return one(t.filter((v, i) => v !== (i + 2) ** 2 - 1)); },
  "se-h2": () => next("se-h2", (i) => 2 * primes[i]),
  "se-h3": () => next("se-h3", (i, v) => n(v) * i + i),
  "se-h4": () => nextLetters("se-h4", (i) => letter(((i + 2) * (i + 3)) / 2)),
  "se-h5": () => next("se-h5", (i, v) => mul(v, div(i, 2))),
};
