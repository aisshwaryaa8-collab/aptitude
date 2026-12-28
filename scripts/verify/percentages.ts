import { down, F, only, pct, up, type Checks } from "./lib";

export const checks: Checks = {
  "pct-e1": () => {
    let total = F(0); // add 240/100 thirty-five times
    for (let i = 0; i < 35; i++) total = total.add(F(240).div(F(100)));
    return total;
  },
  "pct-e2": () => only(100, (p) => pct(p, 600).eq(F(432))),
  "pct-e3": () => only(2000, (price) => price.sub(F(800)).mul(F(100)).eq(F(15 * 800))),
  "pct-e4": () => only(1000, (n) => pct(40, n).eq(F(64))),
  "pct-e5": () => only(300, (p) => pct(p, 45).eq(F(18))),

  "pct-m1": () => {
    const bala = F(7000);
    const asha = up(bala, 25);
    return only(100, (p) => asha.sub(pct(p, asha)).eq(bala), "0.5");
  },
  "pct-m2": () => {
    const start = F(350);
    const end = down(up(start, 20), 20);
    return end.sub(start).div(start).mul(F(100));
  },
  "pct-m3": () => {
    const price = F(45), quantity = F(12);
    const spend = price.mul(quantity);
    return only(100, (cut) => up(price, 60).mul(quantity.sub(pct(cut, quantity))).eq(spend), "0.5");
  },
  "pct-m4": () => {
    let people = F(50000);
    for (let year = 0; year < 2; year++) people = up(people, 10);
    return people;
  },
  "pct-m5": () => only(2000, (max) => pct(40, max).sub(F(178)).eq(F(22))),

  "pct-h1": () =>
    only(30000, (polled) => {
      const valid = polled.sub(pct(10, polled));
      const winner = pct(60, valid);
      return winner.sub(valid.sub(winner)).eq(F(1800));
    }),
  "pct-h2": () => only(45, (dried) => dried.sub(pct(10, dried)).eq(F(45).sub(pct(80, 45))), "0.5"),
  "pct-h3": () =>
    only(2000, (total) => {
      // onlyEnglish + onlyMaths + both + neither = total
      const both = F(330);
      const onlyEnglish = pct(70, total).sub(both);
      const onlyMaths = pct(65, total).sub(both);
      return onlyEnglish.add(onlyMaths).add(both).add(pct(20, total)).eq(total);
    }),
  "pct-h4": () =>
    only(200, (reduced) => {
      if (reduced.n === 0n) return false;
      const original = reduced.div(F("0.8"));
      return F(800).div(reduced).sub(F(800).div(original)).eq(F(5));
    }, "0.5"),
  "pct-h5": () => {
    const income = F(36000);
    const spending = pct(75, income);
    const before = income.sub(spending);
    const after = up(income, 20).sub(up(spending, 10));
    return only(200, (p) => before.add(pct(p, before)).eq(after), "0.5");
  },
};
