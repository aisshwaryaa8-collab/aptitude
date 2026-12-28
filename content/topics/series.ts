import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const series: Topic = {
  slug: "series",
  summary: "Finding the rule behind a list of numbers or letters, starting with the gaps.",
  concept: [
    {
      title: "Look at the gaps first",
      body: [
        "Write the difference between neighbours. If the gaps are equal, or grow in a pattern of their own, you have the rule.",
        r`For 2, 5, 10, 17 the gaps are 3, 5 and 7, so the next gap is 9.`,
      ],
    },
    {
      title: "Then try multiplying",
      body: ["If the numbers grow or shrink fast, check the ratio between neighbours. Some series multiply and then add a small number."],
    },
    {
      title: "Two series in one",
      body: ["If the numbers go up and down, look at every second term. There may be two series taking turns."],
    },
    {
      title: "Letters are numbers",
      body: ["Use A = 1 to Z = 26. Remember E = 5, J = 10, O = 15, T = 20 and Y = 25, and count from the nearest one."],
    },
  ],
  examples: [
    {
      question: "What comes next: 4, 7, 12, 19, 28, ?",
      steps: ["The gaps are 3, 5, 7 and 9.", r`They go up by 2, so the next gap is 11: $28 + 11 = 39$.`],
      answer: "39",
    },
  ],
  formulas: [
    { name: "Equal gaps", tex: r`a_n = a + (n - 1)d`, note: "First term a, gap d." },
    { name: "Equal ratios", tex: r`a_n = a \times r^{\,n - 1}`, note: "First term a, ratio r." },
    { name: "Opposite letters", tex: r`\text{position} + \text{opposite} = 27`, note: "A and Z, B and Y, C and X, and so on." },
  ],
  shortcuts: [
    {
      name: "Know the famous lists",
      how: "Squares, cubes and primes turn up often. Check whether each term is one of these, or one more or less.",
      example: r`3, 8, 15, 24 are each one less than a square: $2^2 - 1$, $3^2 - 1$, $4^2 - 1$, $5^2 - 1$.`,
      limits: "Test the rule on every term, not only the first two.",
    },
    {
      name: "Gaps of the gaps",
      how: "If the gaps show no clear pattern, take the differences between the gaps.",
      example: "For 6, 11, 21, 36 the gaps are 5, 10 and 15, and those go up by 5.",
      limits: "Needs at least four terms. With fewer you can’t be sure of the pattern.",
    },
  ],
  traps: [
    { mistake: "Stopping at a rule that fits two terms.", fix: r`2, 4 could be doubling or adding 2. Check against the third term and the rest.` },
    { mistake: "Missing an alternating pattern.", fix: "If gaps switch between plus and minus, split the list into odd and even places." },
    { mistake: "Miscounting letters.", fix: "Write the position numbers down. One slip gives a wrong option that looks right." },
  ],
  questions: [
    q("se-e1", "What comes next: 4, 9, 14, 19, 24, ?", ["28", "29", "30", "34"], 1,
      ["Each gap is 5.", r`$24 + 5 = 29$.`], r`$24 + 5 = 29$.`, "Look at the gaps first"),
    q("se-e2", "What comes next: 2, 6, 18, 54, ?", ["108", "72", "162", "216"], 2,
      ["Each term is 3 times the one before.", r`$54 \times 3 = 162$.`], r`$54 \times 3 = 162$.`, "Then try multiplying", { trap: [0, "108 only doubles the last term."] }),
    q("se-e3", "What comes next: 1, 4, 9, 16, 25, ?", ["36", "34", "35", "49"], 0,
      [r`These are squares: $1^2$, $2^2$, $3^2$, $4^2$, $5^2$.`, r`Next is $6^2 = 36$.`], r`The gaps are 3, 5, 7 and 9, so add 11: $25 + 11 = 36$.`, "Know the famous lists"),
    q("se-e4", "What comes next: B, D, F, H, ?", ["I", "K", "L", "J"], 3,
      ["The positions are 2, 4, 6 and 8.", "Next is position 10, which is J."], "Skip one letter each time: H, skip I, then J.", "Letters are numbers", { trap: [0, "I is the very next letter, but each step skips one."] }),
    q("se-e5", "What comes next: 80, 40, 20, 10, ?", ["0", "5", "8", "2.5"], 1,
      ["Each term is half the one before.", r`$10 \div 2 = 5$.`], r`$10 \div 2 = 5$.`, "Then try multiplying", { trap: [0, "0 subtracts 10, but the gaps are halving too."] }),

    q("se-m1", "What comes next: 3, 7, 15, 31, 63, ?", ["95", "125", "127", "126"], 2,
      ["The gaps are 4, 8, 16 and 32, and each one doubles.", r`Next gap is 64: $63 + 64 = 127$.`], r`Double and add 1: $63 \times 2 + 1 = 127$.`, "Look at the gaps first", { trap: [3, "126 doubles but forgets to add 1."] }),
    q("se-m2", "What comes next: 2, 5, 10, 17, 26, ?", ["37", "35", "36", "39"], 0,
      ["The gaps are 3, 5, 7 and 9.", r`Next gap is 11: $26 + 11 = 37$.`], r`Each term is a square plus 1, so $6^2 + 1 = 37$.`, "Know the famous lists", { trap: [2, "36 is the square without the extra 1."] }),
    q("se-m3", "What comes next: AZ, BY, CX, DW, ?", ["EU", "EV", "FV", "EW"], 1,
      ["The first letters go A, B, C, D, so next is E.", "The second letters go back: Z, Y, X, W, so next is V.", "Together: EV."], "The pair are opposite letters, and the opposite of E is V: EV.", "Letters are numbers"),
    q("se-m4", "What comes next: 5, 6, 10, 19, 35, ?", ["51", "55", "71", "60"], 3,
      ["The gaps are 1, 4, 9 and 16, which are squares.", r`Next gap is $5^2 = 25$, and $35 + 25 = 60$.`], r`$35 + 25 = 60$.`, "Look at the gaps first", { trap: [0, "51 repeats the last gap of 16."] }),
    q("se-m5", "What comes next: 7, 10, 9, 12, 11, ?", ["10", "13", "14", "15"], 2,
      ["The steps are +3, −1, +3, −1.", r`Next is +3: $11 + 3 = 14$.`], r`Every second term goes 10, 12, so the next is $12 + 2 = 14$.`, "Two series in one", { trap: [0, "10 takes away 1, but it is the turn to add 3."] }),

    q("se-h1", "One number in this series is wrong. Which one? 3, 8, 15, 24, 34, 48, 63", ["24", "48", "15", "34"], 3,
      ["The gaps are 5, 7, 9, 10, 14 and 15. They should go up by 2 each time.", r`The rule is a square minus 1: $4^2 - 1 = 15$, $5^2 - 1 = 24$, $6^2 - 1 = 35$.`, "The fifth term should be 35, so 34 is wrong."],
      r`Add 1 to each: 4, 9, 16, 25, 35, 49, 64. Only 35 is not a square, so 34 is wrong.`, "Know the famous lists"),
    q("se-h2", "What comes next: 4, 6, 10, 14, 22, 26, ?", ["30", "34", "38", "32"], 1,
      ["Halve every term: 2, 3, 5, 7, 11, 13. These are prime numbers.", r`The next prime is 17, and $17 \times 2 = 34$.`], r`$2 \times 17 = 34$.`, "Know the famous lists", { trap: [0, "30 would need 15, which is not prime."] }),
    q("se-h3", "What comes next: 2, 3, 8, 27, 112, ?", ["565", "560", "448", "672"], 0,
      [r`$2 \times 1 + 1 = 3$, $3 \times 2 + 2 = 8$, $8 \times 3 + 3 = 27$, $27 \times 4 + 4 = 112$.`, r`Next: $112 \times 5 + 5 = 565$.`],
      r`The ratio is close to 1, 3, 3 and 4, so try multiply and add. $112 \times 5 + 5 = 565$.`, "Then try multiplying", { trap: [1, "560 multiplies by 5 but does not add 5."] }),
    q("se-h4", "What comes next: C, F, J, O, ?", ["S", "T", "U", "V"], 2,
      ["The positions are 3, 6, 10 and 15.", "The gaps are 3, 4 and 5, so the next gap is 6.", r`$15 + 6 = 21$, which is U.`], "O is 15, and 6 more is 21: U.", "Letters are numbers", { trap: [1, "T repeats the last gap of 5."] }),
    q("se-h5", "What comes next: 12, 6, 6, 9, 18, ?", ["27", "36", "54", "45"], 3,
      [r`$12 \times 0.5 = 6$, $6 \times 1 = 6$, $6 \times 1.5 = 9$, $9 \times 2 = 18$.`, r`The multiplier goes up by a half: $18 \times 2.5 = 45$.`], r`$18 \times 2.5 = 45$.`, "Then try multiplying", { trap: [1, "36 repeats the last multiplier of 2."] }),
  ],
};
