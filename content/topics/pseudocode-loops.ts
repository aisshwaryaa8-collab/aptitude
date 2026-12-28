import type { Question, Topic } from "@/lib/types";
import { q } from "../q";

const ask = "What does this code print?";
type Trap = [Question["answer"], string];
const c = (code: string, trap?: Trap) => ({ given: { code: code.trim() }, ...(trap && { trap }) });

export const pseudocodeLoops: Topic = {
  slug: "pseudocode-loops",
  summary: "Working out what a short piece of code prints by following it line by line on paper.",
  concept: [
    {
      title: "Trace with a table",
      body: ["Make one column for each variable and write a new row whenever a value changes. Never hold the values in your head."],
    },
    {
      title: "Whole-number operators",
      body: ["Here **div** divides and drops the remainder, and **mod** gives only the remainder. So 17 div 5 is 3 and 17 mod 5 is 2."],
    },
    {
      title: "How the loops differ",
      body: [
        "**for i = 1 to 5** includes both 1 and 5. **while** checks first, so it may run zero times. **repeat … until** checks last, so it always runs at least once.",
        "**break** leaves the loop at once. **continue** skips the rest of this round and goes on to the next.",
      ],
    },
    {
      title: "Bitwise operators",
      body: [
        "These work on binary digits. **&** gives 1 where both bits are 1, **|** where at least one is 1, and **^** where exactly one is 1.",
        "**>> 1** drops the last binary digit, which halves the number. **<< 1** doubles it.",
      ],
    },
  ],
  examples: [
    {
      given: { code: "x = 1\nfor i = 1 to 3\n  x = x * 2 + i\nend for\nprint x" },
      question: "What does this code print?",
      steps: ["i = 1: x becomes 1 × 2 + 1, which is 3.", "i = 2: x becomes 3 × 2 + 2, which is 8.", "i = 3: x becomes 8 × 2 + 3, which is 19."],
      answer: "19",
    },
  ],
  formulas: [
    { name: "Order of work", rule: "Brackets, then *, div and mod, then + and −, then comparisons, then and, then or", note: "Operators on the same level go from left to right." },
    { name: "Rounds in a for loop", tex: String.raw`\text{last} - \text{first} + 1`, note: "for i = 3 to 9 runs 7 times." },
    { name: "Last digit", rule: "n mod 10 gives the last digit, and n div 10 removes it", note: "The usual way to go through the digits of a number." },
    { name: "Odd or even", rule: "n mod 2 is 0 for even and 1 for odd", note: "n & 1 gives the same result." },
  ],
  shortcuts: [
    {
      name: "Name the job",
      how: "Before you trace, see whether the code does something you know: a sum, a count, a digit sum or a swap.",
      example: "A loop with n mod 10 and n div 10 that adds to a total is a digit sum.",
      limits: "Check the starting values and the limits. Tests often change one small thing.",
    },
    {
      name: "Count, don’t trace",
      how: "If a nested loop only adds 1, count how many times the inner line runs.",
      example: "If j goes from i to 4 while i goes from 1 to 4, the line runs 4 + 3 + 2 + 1 times.",
      limits: "Only when the inner line does the same thing every time.",
    },
  ],
  traps: [
    { mistake: "Stopping a for loop one round early.", fix: "Here “1 to 5” includes 5. Say the values of i aloud: 1, 2, 3, 4, 5." },
    { mistake: "Using the old value after a variable has changed.", fix: "Each line uses the newest values. Cross out the old ones in your table." },
    { mistake: "Working from left to right without precedence.", fix: "2 + 3 * 4 is 14, not 20." },
  ],
  questions: [
    q("lo-e1", ask, ["7 3", "10 7", "3 7", "3 10"], 2, ["a = 7 + 3, so a is 10.", "b = 10 − 3, so b is 7.", "a = 10 − 7, so a is 3. The output is 3 7."], "This is the usual swap without a third variable, so 7 and 3 change places: 3 7.", "Name the job",
      c("a = 7\nb = 3\na = a + b\nb = a - b\na = a - b\nprint a, b", [0, "7 3 is the starting order. The three lines swap the values."])),
    q("lo-e2", ask, ["High", "Low", "High Low", "2"], 1, ["17 mod 5 is 2, because 15 is the nearest multiple of 5 below 17.", "2 > 2 is false, so the else part runs.", "It prints Low."], "2 is not greater than 2, so it prints Low.", "Whole-number operators",
      c('x = 17\nif x mod 5 > 2 then\n  print "High"\nelse\n  print "Low"\nend if', [0, "High would need the remainder to be 3 or 4."])),
    q("lo-e3", ask, ["10", "5", "20", "15"], 3, ["i takes the values 1, 2, 3, 4 and 5.", String.raw`The total is $1 + 2 + 3 + 4 + 5 = 15$.`], String.raw`$\frac{5 \times 6}{2} = 15$.`, "Name the job",
      c("total = 0\nfor i = 1 to 5\n  total = total + i\nend for\nprint total", [0, "10 stops at 4, but the loop includes 5."])),
    q("lo-e4", ask, ["7", "9", "11", "5"], 0, ["Multiplying and dividing come first: 3 * 4 is 12, and 12 div 2 is 6.", String.raw`Then $2 + 6 - 1 = 7$.`], String.raw`$2 + 6 - 1 = 7$.`, "Order of work",
      c("print 2 + 3 * 4 div 2 - 1", [1, "9 works from left to right: 5, 20, 10, 9."])),
    q("lo-e5", ask, ["5", "3", "2", "1"], 2, ["n goes 20, 10, 5.", "5 is still more than 3, so n becomes 5 div 2, which is 2.", "2 is not more than 3, so the loop ends and it prints 2."], "Halve until the value is 3 or less: 20, 10, 5, 2.", "How the loops differ",
      c("n = 20\nwhile n > 3\n  n = n div 2\nend while\nprint n", [0, "5 is still greater than 3, so the loop runs once more."])),

    q("lo-m1", ask, ["6", "3", "10", "4"], 1, ["i must be a multiple of 3 and odd.", "From 1 to 20 those are 3, 9 and 15.", "The count is 3."], "Odd multiples of 3 up to 20 are 3, 9 and 15, so 3.", "Count, don’t trace",
      c("count = 0\nfor i = 1 to 20\n  if i mod 3 == 0 and i mod 2 == 1 then\n    count = count + 1\n  end if\nend for\nprint count", [0, "6 counts every multiple of 3, but the number must be odd too."])),
    q("lo-m2", ask, ["16", "6", "8", "10"], 3, ["For i = 1, j runs from 1 to 4, which is 4 times.", "For i = 2, 3 and 4 it runs 3, 2 and 1 times.", String.raw`$4 + 3 + 2 + 1 = 10$.`], String.raw`$4 + 3 + 2 + 1 = 10$.`, "Count, don’t trace",
      c("count = 0\nfor i = 1 to 4\n  for j = i to 4\n    count = count + 1\n  end for\nend for\nprint count", [0, "16 would be right if j always started from 1."])),
    q("lo-m3", ask, ["22", "4", "9274", "18"], 0, ["n mod 10 takes the last digit and n div 10 removes it.", String.raw`The digits are added: $9 + 2 + 7 + 4 = 22$.`], String.raw`It is a digit sum: $4 + 7 + 2 + 9 = 22$.`, "Last digit",
      c("n = 4729\ns = 0\nwhile n > 0\n  s = s + n mod 10\n  n = n div 10\nend while\nprint s", [2, "9274 would need s * 10 in the first line of the loop. That reverses the number."])),
    q("lo-m4", ask, ["8 14 22", "8 6 14", "8 14 6", "10 12 2"], 2, ["In binary, 12 is 1100 and 10 is 1010.", "Both bits 1: 1000, which is 8. At least one: 1110, which is 14. Exactly one: 0110, which is 6.", "The output is 8 14 6."], "The third result is always the second minus the first: 14 − 8 is 6. So 8 14 6.", "Bitwise operators",
      c("a = 12\nb = 10\nprint a & b, a | b, a ^ b", [0, "8 14 22 reads ^ as addition. Here it means exactly one bit is 1."])),
    q("lo-m5", ask, ["8 9", "11 8", "14 7", "11 9"], 1, ["Round 1: a is 8 and b is 9. 8 > 9 is false, so it repeats.", "Round 2: a is 11 and b is 8. 11 > 8 is true, so it stops.", "The output is 11 8."], "The gap of 5 closes by 4 each round, so it takes 2 rounds: 5 + 6 and 10 − 2, which is 11 8.", "How the loops differ",
      c("a = 5\nb = 10\nrepeat\n  a = a + 3\n  b = b - 1\nuntil a > b\nprint a, b", [0, "8 9 stops too early, because 8 is not greater than 9."])),

    q("lo-h1", ask, ["28", "120", "33", "38"], 2, ["i = 1 (odd): 1 + 1 is 2. i = 2 (even): 2 × 2 is 4.", "i = 3 (odd): 4 + 3 is 7. i = 4 (even): 7 × 4 is 28.", "i = 5 (odd): 28 + 5 is 33."], "Follow x only: 1, 2, 4, 7, 28, 33.", "Trace with a table",
      c("x = 1\nfor i = 1 to 5\n  if i mod 2 == 0 then\n    x = x * i\n  else\n    x = x + i\n  end if\nend for\nprint x", [0, "28 leaves out the last round, i = 5."])),
    q("lo-h2", ask, ["4", "6", "5", "2"], 0, ["n & 1 is 1 when the last binary digit is 1, and n >> 1 drops that digit.", "So the code counts the 1s in the binary form of n.", String.raw`$45 = 32 + 8 + 4 + 1$, which is 101101. It has 4 ones.`], String.raw`$45 = 32 + 8 + 4 + 1$ uses 4 powers of two, so it has 4 ones.`, "Bitwise operators",
      c("n = 45\nc = 0\nwhile n > 0\n  c = c + (n & 1)\n  n = n >> 1\nend while\nprint c", [1, "6 is the number of binary digits, not the number of 1s."])),
    q("lo-h3", ask, ["1 2", "1 2 4 5", "1 2 3 4", "1 2 4"], 3, ["i = 1 and i = 2 are printed.", "i = 3: continue skips the print. i = 4 is printed.", "i = 5: break ends the loop before printing. The output is 1 2 4."], "3 is skipped and 5 stops the loop, which leaves 1 2 4.", "How the loops differ",
      c("for i = 1 to 8\n  if i == 3 then\n    continue\n  end if\n  if i == 5 then\n    break\n  end if\n  print i\nend for", [0, "1 2 treats continue as if it were break."])),
    q("lo-h4", ask, ["5 120", "6 120", "5 24", "6 720"], 1, ["b becomes 1 × 2, then 2 × 3, then 6 × 4, then 24 × 5: that is 2, 6, 24, 120.", "a goes up after each step: 3, 4, 5, 6.", "120 is not less than 100, so it stops. The output is 6 120."], "b runs through 2, 6, 24, 120. The last factor was 5, and a went up once more: 6 120.", "Trace with a table",
      c("a = 2\nb = 1\nwhile b < 100\n  b = b * a\n  a = a + 1\nend while\nprint a, b", [0, "5 120 forgets that a goes up once more after the last multiplication."])),
    q("lo-h5", ask, ["36", "14", "22", "11"], 2, ["Without the condition, the sum of all products is (1 + 2 + 3) × (1 + 2 + 3), which is 36.", String.raw`The skipped ones are $1 + 4 + 9 = 14$.`, String.raw`$36 - 14 = 22$.`], String.raw`The pairs 1×2, 1×3 and 2×3 each appear twice: $2 \times (2 + 3 + 6) = 22$.`, "Trace with a table",
      c("s = 0\nfor i = 1 to 3\n  for j = 1 to 3\n    if i != j then\n      s = s + i * j\n    end if\n  end for\nend for\nprint s", [0, "36 includes the rounds where i equals j."])),
  ],
};
