import { add, div, down, eq, F, mul, one, only, range, sub, up, type Checks } from "./lib";

export const checks: Checks = {
  "pl-e1": () => only(100, (p) => eq(up(1200, p), 1500)),
  "pl-e2": () => down(650, 8),
  "pl-e3": () => down(2400, 15),
  "pl-e4": () => only(2000, (c) => eq(up(c, 15), 1380)),
  "pl-e5": () => only(100, (d) => eq(down(760, d), down(down(760, 20), 10))),
  "pl-m1": () => only(100, (p) => eq(up(240, p), down(up(240, 30), 10))),
  "pl-m2": () => {
    const cost = F(7), sale = div(mul(15, cost), 12);
    return only(100, (p) => eq(up(cost, p), sale));
  },
  "pl-m3": () => {
    const a = only(2000, (c) => eq(up(c, 10), 990)), b = only(2000, (c) => eq(down(c, 10), 990));
    const change = mul(div(sub(1980, add(a, b)), add(a, b)), 100);
    return change.n < 0n ? `${mul(change, -1)}% loss` : `${change}% gain`;
  },
  "pl-m4": () => only(100, (p) => eq(up(800, p), 1000), "0.5"),
  "pl-m5": () => up(only(2000, (c) => eq(down(c, 10), 720)), 10),
  "pl-h1": () => only(100, (m) => eq(down(up(350, m), 25), up(350, 20))),
  "pl-h2": () => only(1000, (c) => eq(sub(up(c, 5), 2), up(down(c, 5), 10))),
  "pl-h3": () => one(range(1, 8999).filter((x) => eq(add(down(x, 20), up(9000 - x, 25)), 9000))),
  "pl-h4": () => {
    const perGram = F("0.05"), income = down(up(mul(perGram, 1000), 20), 10);
    return only(100, (p) => eq(up(mul(perGram, 900), p), income));
  },
  "pl-h5": () => only(3000, (a) => eq(up(up(a, 20), 25), 2250)),
};
