import { one, range, type Checks } from "./lib";

const names = ["North", "North-east", "East", "South-east", "South", "South-west", "West", "North-west"];
const turn = (d: string, degrees: number) => names[(((names.indexOf(d) + degrees / 45) % 8) + 8) % 8];
const L = -90, R = 90;
const step: Record<string, [number, number]> = { North: [0, 1], East: [1, 0], South: [0, -1], West: [-1, 0] };

/** Follows [turn, distance] pairs from the origin. */
function walk(facing: string, moves: [number, number][]) {
  let [x, y] = [0, 0];
  for (const [t, d] of moves) { facing = turn(facing, t); x += step[facing][0] * d; y += step[facing][1] * d; }
  return { x, y, facing };
}
const go = (...legs: [string, number][]) => legs.reduce((p, [d, n]) => ({ x: p.x + step[d][0] * n, y: p.y + step[d][1] * n }), { x: 0, y: 0 });
const far = ({ x, y }: { x: number; y: number }) => one(range(1, 200).filter((d) => d * d === x * x + y * y));
/** Compass name, only for exact multiples of 45°. */
function bearing({ x, y }: { x: number; y: number }) {
  if (x && y && Math.abs(x) !== Math.abs(y)) throw new Error("Not an exact direction");
  const ns = y > 0 ? "North" : y < 0 ? "South" : "", ew = x > 0 ? "east" : x < 0 ? "west" : "";
  return ns && ew ? `${ns}-${ew}` : ns || ew[0].toUpperCase() + ew.slice(1);
}
const place = (p: { x: number; y: number }) => `${far(p)} m ${bearing(p).toLowerCase()}`;

export const checks: Checks = {
  "ds-e1": () => far(go(["North", 3], ["East", 4])),
  "ds-e2": () => walk("North", [[R, 1], [R, 1], [L, 1]]).facing,
  "ds-e3": () => turn("North", 135),
  "ds-e4": () => walk("South", [[0, 10], [L, 6]]).facing,
  "ds-e5": () => bearing(go(["North", 6], ["West", 6])),
  "ds-m1": () => place(walk("North", [[0, 10], [R, 5], [R, 10], [L, 5]])),
  "ds-m2": () => one(names.filter((d) => turn(d, L) === turn("East", 180))),
  "ds-m3": () => { const a = go(["North", 2]), c = go(["East", 2]); return bearing({ x: a.x - c.x, y: a.y - c.y }); },
  "ds-m4": () => far(walk("South", [[0, 9], [L, 5], [L, 21]])),
  "ds-m5": () => { const twelve = one(names.filter((d) => turn(d, 6 * 30) === "North")); return turn(twelve, 15 * 6); },
  "ds-h1": () => { const by = one(range(0, 7).map((k) => k * 45).filter((k) => turn("South-east", k) === "North" && turn("North-east", k) === "West")); return turn("West", by); },
  "ds-h2": () => place(walk("North", [[0, 20], [R, 30], [R, 35], [L, 15], [L, 15]])),
  "ds-h3": () => { const a = go(["North", 5], ["East", 9]), b = go(["South", 3], ["West", 6]); return far({ x: a.x - b.x, y: a.y - b.y }); },
  "ds-h4": () => turn(turn(turn("North-west", 90), -180), -90),
  "ds-h5": () => far(go(["East", 4], ["South", 15], ["West", 12], ["North", 9])),
};
