/** Exact rational arithmetic, so checks never depend on floating point. */
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b));

export class Fraction {
  readonly n: bigint;
  readonly d: bigint;

  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error("Division by zero");
    const g = gcd(n, d) || 1n;
    const s = d < 0n ? -1n : 1n;
    this.n = (s * n) / g;
    this.d = (s * d) / g;
  }

  static of(v: number | string | Fraction): Fraction {
    if (v instanceof Fraction) return v;
    const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(v));
    if (!m) throw new Error(`Not an exact number: ${v}`);
    const decimals = m[3] ?? "";
    const n = BigInt(m[2] + decimals);
    return new Fraction(m[1] ? -n : n, 10n ** BigInt(decimals.length));
  }

  add(o: Fraction) { return new Fraction(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o: Fraction) { return new Fraction(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o: Fraction) { return new Fraction(this.n * o.n, this.d * o.d); }
  div(o: Fraction) { return new Fraction(this.n * o.d, this.d * o.n); }
  eq(o: Fraction) { return this.n === o.n && this.d === o.d; }
  toString() { return this.d === 1n ? `${this.n}` : `${this.n}/${this.d} (${Number(this.n) / Number(this.d)})`; }
}
