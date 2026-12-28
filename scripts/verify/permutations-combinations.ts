import { combos, count, perms, product, range, total, words, type Checks } from "./lib";

const people = (men: number, women: number) => [...Array(men).fill("m"), ...Array(women).fill("w")].map((s, i) => `${s}${i}`);
const women = (team: string[]) => count(team, (p) => p[0] === "w");
const digits = (ds: number[]) => perms(ds, 3).map((d) => Number(d.join("")));

export const checks: Checks = {
  "pc-e1": () => words("APPLE").length,
  "pc-e2": () => combos(range(1, 8), 3).length,
  "pc-e3": () => perms(range(1, 5)).length,
  "pc-e4": () => combos(range(1, 10), 2).length,
  "pc-e5": () => new Set(digits([1, 2, 3, 4, 5])).size,
  "pc-m1": () => count(words("LEADER"), (w) => /[AE]{3}/.test(w)),
  "pc-m2": () => count(combos(people(6, 4), 5), (t) => women(t) === 2),
  // Seat 0 is fixed, since turning the table changes nothing. A and B are people 0 and 1.
  "pc-m3": () => count(perms(range(1, 5)).map((p) => [0, ...p]), (s) => { const gap = s.indexOf(1); return gap === 1 || gap === 5; }),
  "pc-m4": () => product(range(1, 5), range(1, 5), range(1, 5)).length,
  "pc-m5": () => count(combos(range(0, 9), 2), ([a, b]) => b - a !== 1 && b - a !== 9),
  "pc-h1": () => count(digits([0, 1, 2, 3, 4]), (n) => n >= 100 && n % 2 === 0),
  "pc-h2": () => count(combos(people(5, 4), 4), (t) => women(t) >= 2),
  "pc-h3": () => words("MOTHER").sort().indexOf("MOTHER") + 1,
  "pc-h4": () => count(perms(range(0, 7)), (s) => s.every((p, i) => p < 5 || i === 0 || s[i - 1] < 5)),
  "pc-h5": () => count(product(range(1, 10), range(1, 10), range(1, 10), range(1, 10)), (s) => total(s) === 10),
};
