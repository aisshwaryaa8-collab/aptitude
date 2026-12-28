import { count, one, range, type Checks } from "./lib";

const divides = (d: number, ...ns: number[]) => ns.every((n) => n % d === 0);
const hcf = (...ns: number[]) => Math.max(...range(1, Math.min(...ns)).filter((d) => divides(d, ...ns)));
const first = (test: (n: number) => boolean, from = 1) => { let n = from; while (!test(n)) n++; return n; };

export const checks: Checks = {
  "ns-e1": () => hcf(84, 126),
  "ns-e2": () => first((n) => [12, 18, 24].every((d) => n % d === 0)),
  "ns-e3": () => 5738 % 9,
  "ns-e4": () => one([5481, 4851, 1845, 4581].filter((n) => n % 11 === 0)),
  "ns-e5": () => one(range(1, 1000).filter((n) => hcf(n, 36) === 12 && first((m) => m % n === 0 && m % 36 === 0) === 180)),
  "ns-m1": () => Number((7n ** 83n) % 10n),
  "ns-m2": () => first((n) => [5, 6, 8].every((d) => n % d === 3), 4),
  "ns-m3": () => Math.max(...range(6, 245).filter((d) => 245 % d === 5 && 1029 % d === 5)),
  "ns-m4": () => count(range(1, 360), (d) => 360 % d === 0),
  "ns-m5": () => { const t = 540 + first((n) => [6, 8, 12, 18].every((d) => n % d === 0)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")} am`; },
  "ns-h1": () => Number(2n ** 100n % 7n),
  "ns-h2": () => { let f = 1n; for (let i = 2n; i <= 100n; i++) f *= i; return /0*$/.exec(String(f))![0].length; },
  "ns-h3": () => first((n) => n % 5 === 3 && n % 6 === 4 && n % 7 === 5),
  "ns-h4": () => one([...new Set(range(0, 50).map((k) => (221 * k + 64) % 13))]),
  "ns-h5": () => count(range(1, 264), (a) => hcf(a, 528 - a) === 33),
};
