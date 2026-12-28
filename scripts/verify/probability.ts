import { combos, count, div, perms, product, range, total, type Checks } from "./lib";

/** Share of listed, equally likely outcomes that satisfy the test. */
const chance = <T>(all: T[], test: (x: T) => boolean) => div(count(all, test), all.length);
const die = range(1, 6);
const balls = (spec: Record<string, number>) => Object.entries(spec).flatMap(([c, n]) => range(1, n).map((i) => c + i));
const is = (c: string) => (b: string) => b[0] === c;

export const checks: Checks = {
  "pr-e1": () => chance(product(["H", "T"], ["H", "T"]), (t) => t.includes("H")),
  "pr-e2": () => chance(product(die, die), (d) => total(d) === 8),
  "pr-e3": () => chance(product(["S", "H", "D", "C"], range(1, 13).map(String)), ([suit, rank]) => suit === "H" || rank === "13"),
  "pr-e4": () => chance(balls({ r: 4, b: 6 }), is("b")),
  "pr-e5": () => chance(range(1, 20), (n) => n % 3 === 0 || n % 5 === 0),
  "pr-m1": () => chance(perms(balls({ r: 5, g: 3 }), 2), (d) => d.every(is("r"))),
  "pr-m2": () => chance(product(range(1, 2), range(1, 3), range(1, 4)), (d) => d.includes(1)),
  "pr-m3": () => chance(range(0, 6), (start) => count(range(0, 365), (d) => (start + d) % 7 === 0) === 53),
  "pr-m4": () => chance(product(die, die), ([a, b]) => (a * b) % 2 === 0),
  "pr-m5": () => chance(combos(balls({ r: 4, b: 6 }), 2), (d) => d.some(is("r"))),
  // Both boxes hold 5 balls, so each ball is equally likely to be the one drawn.
  "pr-h1": () => { const red = [...balls({ r: 3, b: 2 }).map((b) => [1, b] as const), ...balls({ r: 1, b: 4 }).map((b) => [2, b] as const)].filter(([, b]) => b[0] === "r"); return chance(red, ([box]) => box === 1); },
  "pr-h2": () => chance(product(range(1, 20), range(1, 20)), ([a, b]) => (a <= 15) !== (b <= 16)).mul(div(100, 1)),
  "pr-h3": () => chance(product(die, die, die), (d) => total(d) === 10),
  "pr-h4": () => chance(perms(range(0, 3)), (p) => p.every((x, i) => x !== i)),
  "pr-h5": () => chance(combos(balls({ m: 5, w: 4 }), 3), (t) => count(t, is("w")) >= 2),
};
