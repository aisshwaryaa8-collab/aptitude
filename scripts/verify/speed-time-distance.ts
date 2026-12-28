import { add, div, eq, F, mul, one, only, product, range, sub, type Checks } from "./lib";

/** km/h to m/s from first principles: 1000 m in 3600 s. */
const ms = (kmh: number) => div(mul(kmh, 1000), 3600);

export const checks: Checks = {
  "st-e1": () => ms(54),
  "st-e2": () => only(60, (t) => eq(mul(ms(72), t), 180)),
  "st-e3": () => only(20, (t) => eq(div(330, t), div(240, 4)), "0.5"),
  "st-e4": () => only(20, (t) => eq(mul(add(12, 3), t), 45), "0.25"),
  "st-e5": () => mul(div(5, 60), 36),
  "st-m1": () => only(100, (t) => eq(sub(mul(ms(54), t), 150), 300)),
  "st-m2": () => only(200, (t) => eq(add(mul(ms(50), t), mul(ms(40), t)), 300)),
  "st-m3": () => one(product(range(1, 40), range(1, 40)).filter(([b, s]) => b > s && 2 * (b + s) === 24 && 3 * (b - s) === 24))[1],
  "st-m4": () => only(300, (t) => eq(mul(div(3, 4), add(t, 20)), t)),
  "st-m5": () => only(5000, (d) => eq(div(d, ms(8)), div(add(d, 200), ms(10))), 50),
  "st-h1": () => only(1000, (l) => eq(div(l, 10), div(add(l, 160), 18))),
  "st-h2": () => only(200, (v) => { const t = div(mul(9, 48), v); return eq(mul(48, t), mul(16, v)); }),
  "st-h3": () => one(product(range(1, 60), range(1, 60)).filter(([b, s]) => b > s && eq(add(div(30, b - s), div(44, b + s)), 10) && eq(add(div(40, b - s), div(55, b + s)), 13)))[0],
  "st-h4": () => only(300, (d) => eq(sub(div(d, 40), div(10, 60)), add(div(d, 50), div(5, 60)))),
  "st-h5": () => F(range(1, 5000).find((t) => (5 * t) % 600 === 0 && (3 * t) % 600 === 0)!),
};
