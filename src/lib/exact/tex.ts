import { Fraction } from "./fraction";

/**
 * Evaluates purely numeric TeX exactly. Returns null when the expression holds
 * letters, words or anything else that is not plain arithmetic.
 */
export function evaluate(tex: string): Fraction | null {
  const src = tex.replace(/\\left|\\right|\\,|\\;|\s+/g, "").replace(/\{,\}/g, "");
  let i = 0;
  class NotNumeric extends Error {}
  const eat = (s: string) => src.startsWith(s, i) && ((i += s.length), true);

  const group = (): Fraction => {
    if (!eat("{")) throw new NotNumeric();
    const v = sum();
    if (!eat("}")) throw new NotNumeric();
    return v;
  };
  const fraction = (): Fraction | null => {
    if (eat("\\frac") || eat("\\tfrac")) {
      const n = group();
      return n.div(group());
    }
    return null;
  };
  const atom = (): Fraction => {
    let v: Fraction;
    const f = fraction();
    if (f) v = f;
    else if (eat("(")) {
      v = sum();
      if (!eat(")")) throw new NotNumeric();
    } else {
      const m = /^\d+(\.\d+)?/.exec(src.slice(i));
      if (!m) throw new NotNumeric();
      i += m[0].length;
      v = Fraction.of(m[0]);
      const mixed = fraction(); // 16\tfrac{2}{3}
      if (mixed) v = v.add(mixed);
    }
    if (eat("^")) {
      const m = /^(\d)|^\{(\d+)\}/.exec(src.slice(i));
      if (!m || Number(m[1] ?? m[2]) > 64) throw new NotNumeric(); // Keeps the numbers small enough to work with.
      i += m[0].length;
      const base = v;
      v = Fraction.of(1);
      for (let k = 0; k < Number(m[1] ?? m[2]); k++) v = v.mul(base);
    }
    if (eat("\\%")) v = v.div(Fraction.of(100));
    return v;
  };
  const product = (): Fraction => {
    let v = atom();
    for (;;) {
      if (eat("\\times")) v = v.mul(atom());
      else if (eat("\\div")) v = v.div(atom());
      else return v;
    }
  };
  const sum = (): Fraction => {
    let v = eat("-") ? Fraction.of(0).sub(product()) : product();
    for (;;) {
      if (eat("+")) v = v.add(product());
      else if (eat("-")) v = v.sub(product());
      else return v;
    }
  };

  try {
    const v = sum();
    return i === src.length ? v : null;
  } catch (e) {
    if (e instanceof NotNumeric) return null;
    throw e;
  }
}

/** Checks every "a = b = c" chain inside $...$. Returns how many equalities held. */
export function checkEquations(text: string): { checked: number; errors: string[] } {
  const errors: string[] = [];
  let checked = 0;
  text.split("$").forEach((tex, i) => {
    if (i % 2 === 0 || !tex.includes("=")) return;
    const values = tex.split("=").map(evaluate).filter((v) => v !== null);
    for (let k = 1; k < values.length; k++) {
      if (values[k].eq(values[0])) checked++;
      else errors.push(`"${tex}": ${values[0]} is not ${values[k]}`);
    }
  });
  return { checked, errors };
}

/** Reads an option such as "₹1,200", "37.5%", "10 kg" or "4% decrease" as a number plus unit. */
export function parseOption(option: string): { value: Fraction; unit: string } | null {
  let s = option.replace(/\$/g, "").trim();
  if (/^no change$/i.test(s)) return { value: Fraction.of(0), unit: "%" };
  let sign = 1;
  const direction = / (increase|decrease)$/.exec(s);
  if (direction) {
    s = s.slice(0, direction.index);
    if (direction[1] === "decrease") sign = -1;
  }
  let unit = "";
  if (s.startsWith("₹")) { unit = "₹"; s = s.slice(1); }
  const suffix = /(\\%|%| ?[a-z]+(?:\/[a-z]+)?(?: [a-z]+)*)$/i.exec(s);
  if (suffix) { unit = suffix[1].replace("\\", "").trim(); s = s.slice(0, suffix.index); }
  const value = evaluate(s.replace(/,/g, ""));
  return value && { value: value.mul(Fraction.of(sign)), unit };
}
