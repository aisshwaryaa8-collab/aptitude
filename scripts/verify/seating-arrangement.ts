import { one, perms, product, type Checks } from "./lib";

const near = (a: number, b: number) => Math.abs(a - b) === 1;
/** Tries every order of the names and keeps the ones that fit all clues. Exactly one must fit. */
const solve = (names: string, fits: (at: (p: string) => number) => boolean) => one(perms([...names]).filter((s) => fits((p) => s.indexOf(p) + 1)));

const row = () => solve("PQRST", (at) => at("Q") === 3 && at("P") === at("Q") - 1 && at("T") === 5 && !near(at("R"), at("Q")));
const heights = () => solve("ABCDE", (at) => at("A") < at("B") && at("C") < at("A") && at("B") < at("D") && at("E") < at("C"));
// Seats 1 to 6 run clockwise and A is fixed in seat 1. Facing the centre, right is anticlockwise.
const wrap = (n: number) => ((n - 1 + 60) % 6) + 1;
const circle = () => solve("ABCDEF", (at) => {
  const right = (p: string) => wrap(at(p) - 1), left = (p: string) => wrap(at(p) + 1), opposite = (p: string) => wrap(at(p) + 3);
  const between = (x: string, a: string, b: string) => (left(x) === at(a) && right(x) === at(b)) || (left(x) === at(b) && right(x) === at(a));
  return at("A") === 1 && opposite("A") === at("D") && right("A") === at("B") && opposite("B") === at("C") && between("E", "A", "C");
});
const floors = () => solve("GHIJKL", (at) => at("G") === 6 && at("K") === 3 && at("H") === at("K") + 1 && Math.abs(at("J") - at("H")) === 3 && at("I") > at("L"));
// Seats run west to east. Row 1 faces south, so its left is east. Row 2 faces north, so its left is west.
const rows = () => one(product(perms([..."ABCD"]), perms([..."PQRS"])).filter(([one, two]) => {
  const at = (p: string) => (one.includes(p) ? one : two).indexOf(p) + 1;
  return at("A") === at("S") && [1, 4].includes(at("B")) && at("B") === at("R") && at("Q") === at("S") - 1 && !near(at("C"), at("B")) && at("D") === at("A") + 1;
}));
const sports = () => one(product(perms([..."VWXYZ"]), perms(["Chess", "Hockey", "Cricket", "Tennis", "Football"])).filter(([seat, sport]) => {
  const at = (p: string) => seat.indexOf(p) + 1, plays = (p: string) => sport[seat.indexOf(p)];
  return at("Z") === 3 && plays("Z") === "Cricket" && sport[0] === "Chess" && plays("V") === "Hockey" && near(at("V"), 1) && !near(at("Y"), at("Z")) && plays("W") === "Tennis" && plays("Y") === "Football";
}));
const name = (s: string) => ({ A: "Anu", B: "Bina", C: "Chitra", D: "Dev", E: "Esha" })[s]!;
const gap = (s: string[], a: string, b: string) => Math.abs(s.indexOf(a) - s.indexOf(b)) - 1;

export const checks: Checks = {
  "sa-e1": () => row()[0],
  "sa-e2": () => { const s = row(); return one(s.slice(s.indexOf("Q") + 1, s.indexOf("T"))); },
  "sa-e3": () => 4 - row().indexOf("P"),
  "sa-e4": () => name(heights()[0]),
  "sa-e5": () => name(heights()[2]),
  "sa-m1": () => { const s = circle(); return s[wrap(s.indexOf("C") + 1 - 1) - 1]; },
  "sa-m2": () => { const s = circle(); return s[wrap(s.indexOf("E") + 1 + 3) - 1]; },
  "sa-m3": () => { const s = circle(); return s[wrap(s.indexOf("D") + 1 + 2) - 1]; },
  "sa-m4": () => floors()[1],
  "sa-m5": () => gap(floors(), "J", "I"),
  "sa-h1": () => { const [a, b] = rows(); return a[b.indexOf("P")]; },
  "sa-h2": () => { const [, b] = rows(); return `${b[0]} and ${b[3]}`; },
  "sa-h3": () => gap(rows()[0], "C", "B"),
  "sa-h4": () => { const [s, sport] = sports(); return s[sport.indexOf("Chess")]; },
  "sa-h5": () => { const [s, sport] = sports(); return sport[one([s.indexOf("Z") + 1, s.indexOf("Y") - 1].filter((v, i, all) => all.indexOf(v) === i))]; },
};
