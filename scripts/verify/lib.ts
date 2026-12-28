import { Fraction } from "../../src/lib/exact/fraction";

/**
 * Helpers for the independent checks. Each check starts from the facts in the
 * question and never sees the stored answer. Where possible it searches for the
 * value that makes the question's story come true instead of using a formula.
 */
export type Truth = Fraction | number | string;
export type Checks = Record<string, () => Truth>;

export const F = Fraction.of;
type N = number | string | Fraction;
export const add = (...xs: N[]) => xs.reduce<Fraction>((a, x) => a.add(F(x)), F(0));
export const mul = (...xs: N[]) => xs.reduce<Fraction>((a, x) => a.mul(F(x)), F(1));
export const sub = (a: N, b: N) => F(a).sub(F(b));
export const div = (a: N, b: N) => F(a).div(F(b));
export const eq = (a: N, b: N) => F(a).eq(F(b));
export const num = (x: Fraction) => Number(x.n) / Number(x.d);
export const pct = (p: N, of: N) => div(mul(p, of), 100);
export const up = (v: N, p: N) => add(v, pct(p, v));
export const down = (v: N, p: N) => sub(v, pct(p, v));

export function one<T>(hits: T[]): T {
  if (hits.length !== 1) throw new Error(`Expected one solution, found ${hits.length}`);
  return hits[0];
}

/** The one value in step, 2*step ... max that satisfies the test. */
export function only(max: number, test: (v: Fraction) => boolean, step: N = 1): Fraction {
  const hits: Fraction[] = [];
  const s = F(step);
  for (let v = s; num(v) <= max; v = v.add(s)) if (test(v)) hits.push(v);
  return one(hits);
}

export const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);
export const count = <T>(xs: T[], test: (x: T) => boolean) => xs.filter(test).length;
export const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export function perms<T>(xs: T[], k = xs.length): T[][] {
  return k === 0 ? [[]] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)], k - 1).map((r) => [x, ...r]));
}
export function combos<T>(xs: T[], k: number): T[][] {
  return k === 0 ? [[]] : xs.flatMap((x, i) => combos(xs.slice(i + 1), k - 1).map((r) => [x, ...r]));
}
/** Different arrangements of a word's letters. */
export const words = (w: string) => [...new Set(perms([...w]).map((p) => p.join("")))];
export const product = <T>(...lists: T[][]): T[][] => lists.reduce<T[][]>((acc, l) => acc.flatMap((a) => l.map((x) => [...a, x])), [[]]);

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** Whole-number ratio of exact values, written like the options: "3 : 4". */
export function ratio(...xs: N[]) {
  const f = xs.map(F);
  const scale = f.reduce((a, x) => a * Number(x.d), 1);
  const w = f.map((x) => Math.round(num(x) * scale));
  const g = w.reduce(gcd);
  return w.map((x) => x / g).join(" : ");
}
