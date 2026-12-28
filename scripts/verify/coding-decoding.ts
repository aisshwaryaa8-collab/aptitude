import { one, perms, product, range, total, type Checks } from "./lib";

const pos = (c: string) => c.charCodeAt(0) - 64;
const at = (k: number) => String.fromCharCode(64 + ((((k - 1) % 26) + 26) % 26) + 1);
const map = (w: string, f: (c: string, i: number) => string) => [...w].map(f).join("");
const back = (w: string) => [...w].reverse().join("");
const sum = (w: string) => total([...w].map(pos));
/** Uses the rule only if it explains every example in the question. */
function rule<T extends string | number>(f: (w: string) => T, examples: Record<string, T>) {
  for (const [w, c] of Object.entries(examples)) if (f(w) !== c) throw new Error(`Rule gives ${f(w)} for ${w}, not ${c}`);
  return f;
}
const vowel = (c: string) => "AEIOU".includes(c);

export const checks: Checks = {
  "cd-e1": () => rule((w) => map(w, (c) => at(pos(c) + 1)), { CAT: "DBU" })("DOG"),
  "cd-e2": () => sum("FACE"),
  "cd-e3": () => rule(back, { PLANT: "TNALP" })("GRAPE"),
  "cd-e4": () => rule((w) => map(w, (c) => at(27 - pos(c))), { A: "Z", B: "Y", C: "X" })("BOLD"),
  "cd-e5": () => {
    const key: Record<string, string> = {};
    for (const [w, c] of [["ROSE", "6821"], ["CHAIR", "73456"]]) [...w].forEach((l, i) => { if (key[l] && key[l] !== c[i]) throw new Error("Codes clash"); key[l] = c[i]; });
    return map("SEARCH", (l) => key[l]);
  },
  "cd-m1": () => rule((w) => map(w, (c, i) => at(pos(c) + i + 1)), { MANGO: "NCQKT" })("LEMON"),
  "cd-m2": () => {
    // Every way to match words with codes, kept only if no word or code gets two partners.
    const sentences = [["bring cold water", "ko la pu"], ["water is clean", "mi la ne"], ["keep cold clean", "pu ne so"]].map(([a, b]) => [a.split(" "), b.split(" ")]);
    const found = product(...sentences.map(([, codes]) => perms(codes))).flatMap((pick) => {
      const pairs = new Set(pick.flatMap((codes, s) => codes.map((c, i) => `${sentences[s][0][i]}=${c}`)));
      const ok = [0, 1].every((side) => new Set([...pairs].map((p) => p.split("=")[side])).size === pairs.size);
      return ok ? [[...pairs].find((p) => p.startsWith("bring="))!.slice(6)] : [];
    });
    return one([...new Set(found)]);
  },
  "cd-m3": () => rule((w) => total([...w].map((c) => 27 - pos(c))), { GO: 32, SHE: 49 })("SOME"),
  "cd-m4": () => map("CHAIR", (c) => at(pos(c) + (vowel(c) ? 1 : -1))),
  "cd-m5": () => ({ Blue: "Green", Green: "Red", Red: "Yellow", Yellow: "White" })["Green"],
  "cd-h1": () => rule((w) => map(back(w), (c) => at(pos(c) + 1)), { STONE: "FOPUT" })("BRAIN"),
  "cd-h2": () => { const f = rule((w) => map(w, (c, i) => at(pos(c) + i + 1)), { GOLD: "HQOH" }); return map("XKQH", (c, i) => one(range(1, 26).map(at).filter((l) => f("A".repeat(i) + l)[i] === c))); },
  "cd-h3": () => rule((w) => sum(w) * w.length, { CAT: 72, DOG: 78, FISH: 168 })("BIRD"),
  "cd-h4": () => rule((w) => map(w, (c) => at(27 - pos(c) + 1)), { RAIN: "JASN" })("COLD"),
  "cd-h5": () => {
    const key: Record<string, string> = { A: "3", E: "7", K: "1", M: "8", R: "5", S: "9", T: "2" };
    const w = "ASKER", c = [...w].map((l) => key[l]), last = w.length - 1;
    if (vowel(w[0]) && !vowel(w[last])) [c[0], c[last]] = [c[last], c[0]];
    else if (!vowel(w[0]) && !vowel(w[last])) c[0] = c[last] = "X";
    return c.join("") + "";
  },
};
