import { dataInterpretation } from "../../content/topics/data-interpretation";
import { add, div, eq, mul, num, one, pct, ratio, sub, total, up, type Checks } from "./lib";
import type { Fraction } from "../../src/lib/exact/fraction";

/** Reads the very table the question shows, so a changed figure changes the answer. */
function table(id: string) {
  const { head, rows } = dataInterpretation.questions.find((x) => x.id === id)!.given!.table!;
  const cell = (row: string, col: string) => Number(rows.find((x) => x[0] === row)![head.indexOf(col)].replace(/[,%]/g, ""));
  const names = rows.map((x) => x[0]);
  return { cell, names, row: (n: string) => head.slice(1).map((c) => cell(n, c)), col: (c: string) => names.map((n) => cell(n, c)) };
}
const growth = (from: Fraction | number, to: Fraction | number) => mul(div(sub(to, from), from), 100);
const best = (names: string[], value: (n: string) => Fraction | number) => {
  const max = Math.max(...names.map((n) => num(add(value(n)))));
  return one(names.filter((n) => num(add(value(n))) === max));
};
const crore = (id: string, product: string, year: "2023" | "2024") => pct(table(id).cell(product, year), year === "2023" ? 60 : 75);

export const checks: Checks = {
  "di-e1": () => total(table("di-e1").col("Feb")),
  "di-e2": () => growth(table("di-e2").cell("North", "Jan"), table("di-e2").cell("North", "Feb")),
  "di-e3": () => div(total(table("di-e3").row("East")), 4),
  "di-e4": () => { const t = table("di-e4"); return best(t.names, (n) => total(t.row(n))); },
  "di-e5": () => ratio(table("di-e5").cell("South", "Jan"), table("di-e5").cell("West", "Jan")),
  "di-m1": () => { const t = table("di-m1"); return best(t.names, (n) => div(t.cell(n, "Hired"), t.cell(n, "Applied"))); },
  "di-m2": () => { const t = table("di-m2"); return mul(100, div(total(t.col("Hired")), total(t.col("Shortlisted")))); },
  "di-m3": () => { const t = table("di-m3"); return total(["D", "E"].map((n) => t.cell(n, "Applied") - t.cell(n, "Shortlisted"))); },
  "di-m4": () => { const t = table("di-m4"); return mul(up(t.cell("A", "Applied"), 25), div(t.cell("A", "Hired"), t.cell("A", "Applied"))); },
  "di-m5": () => { const t = table("di-m5"); const rate = (n: string) => div(t.cell(n, "Shortlisted"), t.cell(n, "Applied")); return ratio(rate("A"), rate("C")); },
  "di-h1": () => growth(crore("di-h1", "Laptops", "2023"), crore("di-h1", "Laptops", "2024")),
  "di-h2": () => best(table("di-h2").names, (n) => growth(crore("di-h2", n, "2023"), crore("di-h2", n, "2024"))),
  "di-h3": () => { const d = sub(crore("di-h3", "Phones", "2024"), crore("di-h3", "Phones", "2023")); return num(d) > 0 ? `It rose by ₹${d} crore` : `It fell by ₹${mul(d, -1)} crore`; },
  "di-h4": () => growth(crore("di-h4", "Watches", "2024"), pct(25, up(75, 20))),
  "di-h5": () => {
    const rate: Record<string, number> = { Phones: 10, Watches: 20, Laptops: 15, Tablets: 15 };
    const t = table("di-h5");
    if (!eq(total(t.col("2024")), 100)) throw new Error("Shares do not add up to 100%");
    return mul(100, div(add(...t.names.map((n) => pct(rate[n], crore("di-h5", n, "2024")))), 75));
  },
};
