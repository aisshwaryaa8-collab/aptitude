import { perms, product, range, type Checks } from "./lib";

/**
 * Lists every case in a wide search space, then sees how many different answers
 * survive each statement. One answer means the statement is enough.
 */
function judge<T>(cases: T[], ask: (c: T) => unknown, one: (c: T) => boolean, two: (c: T) => boolean): string {
  const answers = (test: (c: T) => boolean) => new Set(cases.filter(test).map((c) => String(ask(c)))).size;
  const both = answers((c) => one(c) && two(c));
  if (!both) throw new Error("The statements contradict each other");
  const i = answers(one) === 1, ii = answers(two) === 1;
  if (i && ii) throw new Error("Each statement alone is enough, which is not one of the options");
  if (i) return "Statement I alone is enough";
  if (ii) return "Statement II alone is enough";
  return both === 1 ? "Both statements together are needed" : "Even both together are not enough";
}
const pairs = (from: number, to: number) => product(range(from, to), range(from, to));
const prime = (n: number) => n > 1 && range(2, n - 1).every((d) => n % d);
const square = (n: number) => Number.isInteger(Math.sqrt(n));

export const checks: Checks = {
  "su-e1": () => judge(range(-100, 100).map((x) => x / 2), (x) => x, (x) => x + 3 === 10, (x) => x > 5),
  "su-e2": () => judge(range(0, 500), (n) => n % 2 === 0, (n) => n % 3 === 0, (n) => n % 4 === 0),
  "su-e3": () => judge(pairs(1, 30), ([l, w]) => l * w, ([l]) => l === 8, ([, w]) => w === 5),
  "su-e4": () => judge(product(range(1, 40), range(1, 40), range(1, 40)), ([riya]) => riya, ([riya, sam]) => riya === sam + 4, ([, sam, tina]) => sam > tina),
  "su-e5": () => judge(product(range(0, 6), [28, 29, 30, 31]), ([first]) => (first + 9) % 7, ([first]) => (first + 2) % 7 === 1, ([, days]) => days === 30),
  "su-m1": () => judge(pairs(-30, 30), ([x, y]) => x + y, ([x, y]) => 2 * x + 2 * y === 18, ([x, y]) => x - y === 3),
  "su-m2": () => judge(pairs(-12, 12), ([x, y]) => x > y, ([x, y]) => x * x > y * y, ([x, y]) => x > 0 && y > 0),
  "su-m3": () => judge(pairs(1, 600), ([c, sp]) => ((sp - c) / c).toFixed(9), ([c, sp]) => 5 * c === 4 * sp, ([c, sp]) => sp - c === 50),
  "su-m4": () => judge(range(10, 99), (n) => n, (n) => Math.floor(n / 10) + (n % 10) === 9, (n) => Math.abs(Math.floor(n / 10) - (n % 10)) === 3),
  "su-m5": () => judge(perms(["A", "B", "C"]), (o) => o[0], (o) => o.indexOf("A") < o.indexOf("B"), (o) => o.indexOf("C") < o.indexOf("A")),
  "su-h1": () => judge(range(10, 20), (n) => n, prime, (n) => square(n - 1)),
  "su-h2": () => judge(range(-400, 400).map((x) => x / 4), (x) => x, (x) => x * x === 16, (x) => x ** 3 === 64),
  "su-h3": () => judge(product(range(1, 800), range(1, 80)), ([, v]) => v, ([l, v]) => l === 10 * v, ([l, v]) => l + 200 === 20 * v),
  "su-h4": () => judge(range(1, 600), (n) => n % 6 === 0, (n) => n ** 3 % 6 === 0, (n) => n ** 2 % 4 === 0),
  "su-h5": () => judge(product(range(1, 60), range(1, 60), range(1, 60)), (t) => t[0] + t[1] + t[2], ([a, b]) => a + b === 40, ([, b, c]) => b + c === 50),
};
