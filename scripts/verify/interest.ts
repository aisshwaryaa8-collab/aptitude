import { add, eq, F, mul, only, pct, sub, up, type Checks } from "./lib";
import type { Fraction } from "../../src/lib/exact/fraction";

type N = number | Fraction;
const compound = (p: N, rate: N, years: number) => { let a = F(p); for (let i = 0; i < years; i++) a = up(a, rate); return a; };
const simple = (p: N, rate: N, years: number) => { let a = F(p); for (let i = 0; i < years; i++) a = add(a, pct(rate, p)); return a; };

export const checks: Checks = {
  "in-e1": () => sub(simple(5000, 8, 3), 5000),
  "in-e2": () => sub(compound(10000, 10, 2), 10000),
  "in-e3": () => only(50, (rate) => eq(simple(700, rate, 8), 1400), "0.5"),
  "in-e4": () => only(10000, (p) => eq(sub(simple(p, 6, 3), p), 540), 10),
  "in-e5": () => simple(4000, 5, 4),
  "in-m1": () => only(20000, (p) => eq(sub(compound(p, 10, 2), simple(p, 10, 2)), 50), 10),
  "in-m2": () => compound(8000, 5, 2),
  "in-m3": () => only(7000, (p) => eq(mul(5, sub(7000, p)), mul(2, sub(8500, p))), 10),
  "in-m4": () => only(50, (rate) => eq(up(4840, rate), 5324)),
  "in-m5": () => { let times = 1, years = 0; while (times < 8) { times *= 2; years += 5; } return times === 8 ? years : NaN; },
  "in-h1": () => only(20000, (p) => eq(sub(compound(p, 10, 3), simple(p, 10, 3)), 93), 10),
  "in-h2": () => only(10000, (x) => eq(add(pct(10, x), pct(8, sub(10000, x))), 920), 10),
  "in-h3": () => only(20000, (p) => { const rate = mul(100, F(600)).div(p); return eq(sub(compound(p, rate, 2), p), 1260); }, 10),
  "in-h4": () => only(4000, (x) => eq(sub(up(sub(up(4200, 10), x), 10), x), 0), 1),
  "in-h5": () => only(13860, (p) => eq(up(up(up(p, 5), 10), 20), 13860), 10),
};
