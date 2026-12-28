import { add, div, eq, F, mul, one, only, product, range, ratio, sub, total, type Checks } from "./lib";

export const checks: Checks = {
  "av-e1": () => only(200, (x) => eq(div(sub(135, x), 4), 25)),
  "av-e2": () => div(total(range(1, 100).filter((n) => n % 2).slice(0, 9)), 9),
  "av-e3": () => ratio(...one(product(range(1, 9), range(1, 9)).filter(([a, b]) => (40 * a + 55 * b) === 45 * (a + b)).slice(0, 1))),
  "av-e4": () => one(range(1, 60).filter((s) => 4 * s + 5 === 3 * (s + 5))),
  "av-e5": () => only(100, (t) => eq(div(add(mul(20, 15), t), 21), 16)),
  "av-m1": () => { const d = 87; return div(2 * d, add(div(d, 40), div(d, 60))); },
  "av-m2": () => one(range(1, 98).filter((a) => 11 * (a - 5) + 98 === 12 * a)),
  "av-m3": () => one(product(range(1, 90), range(1, 90)).filter(([a, b]) => 3 * a === 5 * b && 5 * (a + 6) === 7 * (b + 6))).at(0)!,
  "av-m4": () => only(100, (w) => eq(div(12, add(60, w)), "0.15")),
  "av-m5": () => div(total([...Array(30).fill(62), ...Array(20).fill(72)]), 50),
  "av-h1": () => { let milk = F(40); for (let i = 0; i < 2; i++) milk = sub(milk, mul(4, div(milk, 40))); return milk; },
  "av-h2": () => only(200, (x) => { const before = sub(294, x), after = sub(312, x); return eq(add(before, x, after), 550); }),
  "av-h3": () => ratio(...one(product(range(1, 7), range(1, 7)).filter(([a, b]) => { const milk = add(div(3 * a, 4), div(5 * b, 8)); return eq(milk, mul(2, sub(a + b, milk))); }).slice(0, 1))),
  "av-h4": () => {
    // Ages in thirds of a year, since they are not whole numbers.
    const [m, d] = one(product(range(30, 300), range(30, 300)).filter(([m, d]) => m - 30 === 5 * (d - 30) && d > 30 && m + 30 === 2 * (d + 30)));
    return div(m + d, 3);
  },
  "av-h5": () => one(range(7, 500).filter((n) => 6 * 40000 + (n - 6) * 15000 === n * 18000)),
};
