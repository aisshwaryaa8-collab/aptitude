import { count, one, type Checks } from "./lib";

type Person = { sex?: "m" | "f"; father?: string; mother?: string; spouse?: string };
type Family = Record<string, Person>;

const parents = (f: Family, x: string) => [f[x]?.father, f[x]?.mother].filter((p): p is string => !!p);
const children = (f: Family, x: string) => Object.keys(f).filter((c) => parents(f, c).includes(x));
const siblings = (f: Family, x: string) => Object.keys(f).filter((s) => s !== x && parents(f, s).some((p) => parents(f, x).includes(p)));
const spouse = (f: Family, x: string) => Object.keys(f).filter((s) => f[s].spouse === x || f[x].spouse === s);

/** What x is to y, found by walking the tree. */
function relation(f: Family, x: string, y: string): string {
  const say = (m: string, w: string) => { const s = f[x].sex; if (!s) throw new Error(`Sex of ${x} is not given`); return s === "m" ? m : w; };
  const up = parents(f, y), down = children(f, y);
  const names = new Set<string>();
  if (up.includes(x)) names.add(say("Father", "Mother"));
  if (down.includes(x)) names.add(say("Son", "Daughter"));
  if (siblings(f, y).includes(x)) names.add(say("Brother", "Sister"));
  if (spouse(f, y).includes(x)) names.add(say("Husband", "Wife"));
  if (up.some((p) => parents(f, p).includes(x))) names.add(say("Grandfather", "Grandmother"));
  if (down.some((c) => children(f, c).includes(x))) names.add(say("Grandson", "Granddaughter"));
  if (up.some((p) => siblings(f, p).includes(x))) names.add(say("Uncle", "Aunt"));
  if (siblings(f, y).some((s) => children(f, s).includes(x))) names.add(say("Nephew", "Niece"));
  if (up.some((p) => siblings(f, p).some((s) => children(f, s).includes(x)))) names.add("Cousin");
  if (down.some((c) => spouse(f, c).includes(x))) names.add(say("Son-in-law", "Daughter-in-law"));
  return one([...names]);
}

const six: Family = {
  D: { sex: "m", spouse: "E" }, E: { sex: "f" },
  B: { sex: "m", father: "D", mother: "E", spouse: "C" }, A: { sex: "f", father: "D", mother: "E" },
  C: { sex: "f" }, F: { sex: "m", father: "B", mother: "C" },
};

/** Builds the family that a coded line such as "P − Q + R × S" describes. */
function decode(line: string): Family {
  const [first, ...rest] = line.split(" ");
  const f: Family = { [first]: {} };
  const facts: [string, string, string][] = [];
  for (let i = 0, a = first; i < rest.length; a = rest[i + 1], i += 2) { f[rest[i + 1]] ??= {}; facts.push([a, rest[i], rest[i + 1]]); }
  // Brothers share parents, so give each pair a stand-in father first and let the facts that follow name him.
  for (const [a, op, b] of facts) {
    if (op === "+") { f[a].sex = "m"; f[b].father = a; }
    if (op === "−") { f[a].sex = "f"; f[a].spouse = b; f[b].sex = "m"; }
    if (op === "÷") { f[a].sex = "f"; f[a].father = b; }
    if (op === "×") f[a].sex = "m";
  }
  for (const [a, op, b] of facts) if (op === "×") { const dad = f[a].father ?? f[b].father ?? `${a}${b}-dad`; f[dad] ??= { sex: "m" }; f[a].father = f[b].father = dad; }
  for (const x of Object.keys(f)) for (const w of spouse(f, x)) if (f[w].sex === "f") for (const c of children(f, x)) f[c].mother ??= w;
  return f;
}

export const checks: Checks = {
  "br-e1": () => relation({ A: { sex: "m", mother: "C" }, B: { mother: "C" }, C: { sex: "f", father: "D" }, D: { sex: "m" } }, "D", "B"),
  "br-e2": () => relation({ P: { sex: "f" }, Q: { sex: "f", mother: "P" }, R: { sex: "m", mother: "P" } }, "R", "P"),
  "br-e3": () => {
    const f: Family = { Grandfather: { sex: "m" }, Dad: { sex: "m", father: "Grandfather" }, Ravi: { sex: "m", father: "Dad" }, Girl: { sex: "f" } };
    f.Girl.father = one(children(f, f[f.Ravi.father!].father!).filter((c) => f[c].sex === "m"));
    return relation(f, "Girl", "Ravi");
  },
  "br-e4": () => relation({ G: { sex: "m" }, Mum: { sex: "f", father: "G" }, Y: { sex: "m", father: "G" }, X: { mother: "Mum" } }, "Y", "X"),
  "br-e5": () => relation({ K: { sex: "m" }, N: { sex: "m", father: "K" }, M: { sex: "f", spouse: "N" } }, "M", "K"),
  "br-m1": () => {
    const f: Family = { Dad: { sex: "m" }, Anil: { sex: "m", father: "Dad" }, Man: { sex: "m" } };
    f.Man.father = one(children(f, "Dad").filter((c) => f[c].sex === "m"));
    return `Anil’s ${relation(f, "Man", "Anil").toLowerCase()}`;
  },
  "br-m2": () => relation(decode("P − Q + R × S"), "P", "S"),
  "br-m3": () => relation({ R: { sex: "f" }, S: { sex: "m", mother: "R", spouse: "T" }, T: { sex: "f" }, U: { sex: "f", father: "S", mother: "T" } }, "U", "R"),
  "br-m4": () => {
    const f: Family = { Mum: { sex: "f" }, Woman: { sex: "f", mother: "Mum" }, Man: { sex: "m" } };
    f.Man.mother = one(children(f, "Mum").filter((c) => f[c].sex === "f"));
    return relation(f, "Woman", "Man");
  },
  "br-m5": () => relation({ X: { sex: "m" }, E: { sex: "f", father: "X" }, F: { sex: "m", father: "X" }, G: { father: "F" }, H: { sex: "f", father: "F" } }, "E", "H"),
  "br-h1": () => relation(six, "C", "D"),
  "br-h2": () => relation(six, "A", "F"),
  "br-h3": () => count(Object.values(six), (p) => p.sex === "f"),
  "br-h4": () => one(["M × K + N", "M + K × N", "M − K + N", "M ÷ K + N"].filter((line) => relation(decode(line), "M", "N") === "Uncle")),
  "br-h5": () => relation({ S: { sex: "m" }, R: { sex: "f", father: "S" }, T: { sex: "m", father: "S" }, P: { sex: "m", mother: "R" }, Q: { mother: "R" }, U: { sex: "f", father: "T" } }, "U", "P"),
};
