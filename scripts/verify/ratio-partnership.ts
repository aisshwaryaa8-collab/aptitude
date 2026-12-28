import { add, div, down, eq, F, mul, one, only, product, range, ratio, sub, type Checks } from "./lib";

export const checks: Checks = {
  "rp-e1": () => only(1800, (b) => eq(mul(5, sub(1800, b)), mul(4, b))),
  "rp-e2": () => { const b = F(60); return ratio(div(mul(b, 2), 3), div(mul(b, 5), 4)); },
  "rp-e3": () => only(100, (x) => eq(div(6, 9), div(14, x))),
  "rp-e4": () => only(5000, (a) => eq(div(a, 12000), div(sub(5000, a), 18000))),
  "rp-e5": () => only(100, (x) => eq(div(4, x), div(x, 25)), "0.5"),
  "rp-m1": () => one(range(1, 200).filter((b) => { const a = div(mul(b, 3), 5); return eq(div(add(a, 9), b + 9), div(3, 4)); })),
  "rp-m2": () => 6 * one(range(1, 100).filter((k) => 5 * k + 2 * 6 * k + 5 * 3 * k === 320)),
  "rp-m3": () => { const v = F(420); return ratio(div(v, 2), div(v, 3), div(v, 4)); },
  "rp-m4": () => { let a = 0, b = 0; for (let m = 1; m <= 12; m++) { a += 8000; if (m > 4) b += 12000; } return div(mul(9000, b), a + b); },
  "rp-m5": () => one(product(range(1, 100), range(1, 100)).filter(([x, y]) => 500 * x - 300 * y === 1600 && 400 * x - 200 * y === 1600).map(([x]) => 500 * x)),
  "rp-h1": () => only(40, (w) => eq(30, mul(2, add(10, w)))),
  "rp-h2": () => { const c = 700, b = 3 * c, a = 2 * b; return div(mul(30000, b), a + b + c); },
  "rp-h3": () => only(20000, (p) => eq(div(mul(3, down(p, 5)), 5), 8550), 10),
  "rp-h4": () => { let a = 0, b = 0; for (let m = 1; m <= 12; m++) { a += m <= 6 ? 6000 : 10000; b += m <= 6 ? 8000 : 6000; } return ratio(a, b); },
  "rp-h5": () => only(5700, (a) => { const b = div(a, "1.5"), c = div(b, "1.5"); return eq(add(a, b, c, 1600), 7300); }),
};
