import { add, div, eq, F, mul, num, one, only, product, range, sub, type Checks } from "./lib";

const per = (days: number) => div(1, days);

export const checks: Checks = {
  "tw-e1": () => only(30, (d) => eq(mul(d, add(per(12), per(6))), 1)),
  "tw-e2": () => { let work = 0; for (let d = 0; d < 20; d++) work += 15; let days = 0; while (work > 0) { work -= 25; days++; } return days; },
  "tw-e3": () => only(100, (b) => eq(mul(6, add(per(10), div(1, b))), 1)),
  "tw-e4": () => only(100, (h) => eq(mul(h, sub(per(8), per(24))), 1)),
  "tw-e5": () => only(100, (a) => eq(mul(8, add(div(1, a), div(1, mul(2, a)))), 1)),
  "tw-m1": () => only(100, (x) => eq(add(mul(6, per(20)), mul(add(6, x), per(30))), 1)),
  "tw-m2": () => {
    // Integer daily units out of 120 for a, b and c.
    const [a, b, c] = one(product(range(0, 12), range(0, 12), range(0, 12)).filter(([a, b, c]) => a + b === 10 && b + c === 8 && c + a === 6));
    return div(120, a + b + c);
  },
  "tw-m3": () => { let level = F(0), h = 0; while (num(level) < 1) { level = add(level, per(10), per(15), mul(-1, per(12))); h++; } return eq(level, 1) ? h : NaN; },
  "tw-m4": () => { const days = only(30, (d) => eq(mul(d, add(per(10), per(15))), 1)); return mul(4500, mul(days, per(10))); },
  "tw-m5": () => { const man = div(1, 6 * 15), woman = div(1, 10 * 15); return only(50, (d) => eq(mul(d, add(mul(3, man), mul(10, woman))), 1), "0.5"); },
  "tw-h1": () => {
    let left = F(1), t = F(0);
    for (let day = 0; ; day++) {
      const rate = day % 2 ? per(12) : per(9);
      if (num(sub(left, rate)) <= 0) return add(t, div(left, rate));
      left = sub(left, rate); t = add(t, 1);
    }
  },
  "tw-h2": () => { let work = 240, extra = 0; for (let d = 1; work > 0; d++) { work -= d <= 8 ? 12 : 18; if (d > 8) extra++; } return work === 0 ? extra : NaN; },
  "tw-h3": () => only(18, (t) => eq(add(mul(t, per(20)), mul(18, per(30))), 1)),
  "tw-h4": () => only(20000, (v) => eq(sub(mul(15, div(v, 10)), 15 * 60 * 4), v), 100),
  "tw-h5": () => {
    // Rates in 1/400ths of the job a day.
    const [, b] = one(product(range(1, 100), range(1, 100)).filter(([m, b]) => (4 * m + 6 * b) * 8 === 400 && (3 * m + 7 * b) * 10 === 400));
    return div(400, 10 * b);
  },
};
