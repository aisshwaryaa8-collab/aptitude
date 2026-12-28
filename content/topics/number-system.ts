import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const numberSystem: Topic = {
  slug: "number-system",
  summary: "Factors, multiples, remainders and last digits. Most questions become easy once you see the repeating pattern.",
  concept: [
    {
      title: "HCF and LCM",
      body: [
        r`The **HCF** is the largest number that divides all the given numbers. The **LCM** is the smallest number that all of them divide.`,
        r`Break each number into primes. The HCF takes the lowest power of each shared prime, and the LCM takes the highest power of every prime.`,
      ],
    },
    {
      title: "Divisibility tests",
      body: [
        "By 3 or 9: add the digits. By 4: look at the last two digits. By 8: the last three digits.",
        "By 11: add alternate digits, take the difference of the two sums, and see whether it is 0 or a multiple of 11.",
      ],
    },
    {
      title: "Remainders behave",
      body: [r`You can replace each number by its remainder before adding or multiplying. To find $23 \times 45$ divided by 7, use $2 \times 3 = 6$, so the remainder is 6.`],
    },
    {
      title: "Last digits repeat",
      body: [r`The last digits of powers of 2, 3, 7 and 8 repeat every 4 steps. For 7 they go 7, 9, 3, 1.`],
    },
  ],
  examples: [
    {
      question: "Find the HCF and LCM of 36 and 60.",
      steps: [r`$36 = 2^2 \times 3^2$ and $60 = 2^2 \times 3 \times 5$.`, r`HCF: $2^2 \times 3 = 12$.`, r`LCM: $2^2 \times 3^2 \times 5 = 180$.`],
      answer: "HCF 12 and LCM 180",
    },
  ],
  formulas: [
    { name: "HCF times LCM", tex: r`a \times b = \text{HCF} \times \text{LCM}`, note: "For two numbers only." },
    { name: "Number of factors", tex: r`(p + 1)(q + 1)(r + 1)`, note: "p, q and r are the powers in the prime factorisation." },
    { name: "Same remainder every time", tex: r`N = \text{LCM} \times k + r`, note: "When every divisor leaves the same remainder r." },
    { name: "Zeros at the end of n!", tex: r`\left\lfloor\frac{n}{5}\right\rfloor + \left\lfloor\frac{n}{25}\right\rfloor + \cdots`, note: "Count the fives, because there are always more twos." },
  ],
  shortcuts: [
    {
      name: "Power cycles",
      how: r`For the last digit, divide the power by 4 and use the remainder. A remainder of 0 means the fourth digit in the cycle.`,
      example: r`$3^{50}$: 50 leaves 2 when divided by 4. The cycle is 3, 9, 7, 1, so the last digit is 9.`,
      limits: "For last digits only. For other divisors, find the cycle of remainders first.",
    },
    {
      name: "Same shortfall",
      how: "If each divisor is short of its remainder by the same amount, the answer is the LCM minus that amount.",
      example: r`Remainders 2, 3 and 4 on dividing by 3, 4 and 5 are all 1 short: $60 - 1 = 59$.`,
      limits: "Only when divisor minus remainder is the same every time.",
    },
  ],
  traps: [
    { mistake: "Using LCM when the question asks for the greatest number.", fix: "“Greatest number that divides” means HCF. “Smallest number divisible by” means LCM." },
    { mistake: "Counting only the multiples of 5 for zeros.", fix: r`25, 50, 75 and 100 give an extra 5 each. $50!$ ends in $10 + 2 = 12$ zeros.` },
    { mistake: "Forgetting 1 and the number itself as factors.", fix: r`$12 = 2^2 \times 3$ has $3 \times 2 = 6$ factors: 1, 2, 3, 4, 6 and 12.` },
  ],
  questions: [
    q("ns-e1", "What is the HCF of 84 and 126?", ["21", "14", "42", "252"], 2,
      [r`$84 = 2^2 \times 3 \times 7$ and $126 = 2 \times 3^2 \times 7$.`, r`HCF: $2 \times 3 \times 7 = 42$.`],
      r`The difference is $126 - 84 = 42$, and 42 divides both, so it is the HCF.`, "HCF and LCM", { trap: [3, "252 is the LCM."] }),
    q("ns-e2", "What is the LCM of 12, 18 and 24?", ["72", "144", "36", "6"], 0,
      [r`$12 = 2^2 \times 3$, $18 = 2 \times 3^2$ and $24 = 2^3 \times 3$.`, r`LCM: $2^3 \times 3^2 = 72$.`],
      r`Try multiples of 24: 24 and 48 fail for 18, but $24 \times 3 = 72$ works for all.`, "HCF and LCM", { trap: [3, "6 is the HCF."] }),
    q("ns-e3", "What is the remainder when 5,738 is divided by 9?", ["2", "3", "7", "5"], 3,
      [r`Add the digits: $5 + 7 + 3 + 8 = 23$.`, r`$23$ divided by 9 leaves $23 - 18 = 5$.`],
      r`Add again: $2 + 3 = 5$.`, "Divisibility tests"),
    q("ns-e4", "Which of these numbers is divisible by 11?", ["5,481", "4,851", "1,845", "4,581"], 1,
      [r`Take alternate digits of 4,851: $4 + 5 = 9$ and $8 + 1 = 9$.`, r`The difference is $9 - 9 = 0$, so 4,851 is divisible by 11. The others give differences of 8, 8 and 6.`],
      r`$4851 = 11 \times 441$, and the alternate sums match only for 4,851.`, "Divisibility tests"),
    q("ns-e5", "The HCF of two numbers is 12 and their LCM is 180. One number is 36. What is the other?", ["60", "48", "72", "15"], 0,
      [r`The product of the numbers is $12 \times 180 = 2160$.`, r`The other is $2160 \div 36 = 60$.`],
      r`$180 \div 36 = 5$, and $5 \times 12 = 60$.`, "HCF times LCM"),

    q("ns-m1", r`What is the last digit of $7^{83}$?`, ["1", "7", "3", "9"], 2,
      [r`The last digits of powers of 7 repeat: 7, 9, 3, 1.`, r`$83 = 4 \times 20 + 3$, so take the third digit in the cycle.`, "The last digit is 3."],
      r`$83$ leaves 3 on division by 4, and $7^3 = 343$ ends in 3.`, "Power cycles"),
    q("ns-m2", "What is the smallest number greater than 3 that leaves a remainder of 3 when divided by 5, 6 and 8?", ["63", "123", "117", "243"], 1,
      [r`The LCM of 5, 6 and 8 is 120.`, r`Add the remainder: $120 + 3 = 123$.`],
      r`$120 + 3 = 123$.`, "Same remainder every time", { trap: [2, "117 subtracts the remainder instead of adding it."] }),
    q("ns-m3", "What is the greatest number that divides 245 and 1,029 and leaves a remainder of 5 each time?", ["24", "12", "8", "16"], 3,
      [r`It must divide $245 - 5 = 240$ and $1029 - 5 = 1024$ exactly.`, r`$1024 = 2^{10}$ and $240 = 2^4 \times 15$.`, r`The HCF is $2^4 = 16$.`],
      r`$1024$ has only twos, so take the twos in $240$: $2^4 = 16$.`, "HCF and LCM"),
    q("ns-m4", "How many factors does 360 have?", ["24", "22", "18", "12"], 0,
      [r`$360 = 2^3 \times 3^2 \times 5$.`, r`Add 1 to each power and multiply: $4 \times 3 \times 2 = 24$.`],
      r`$(3 + 1) \times (2 + 1) \times (1 + 1) = 24$.`, "Number of factors", { trap: [1, "22 leaves out 1 and 360 itself."] }),
    q("ns-m5", "Four bells ring every 6, 8, 12 and 18 minutes. They ring together at 9:00 am. When do they next ring together?", ["9:36 am", "10:00 am", "10:12 am", "10:24 am"], 2,
      [r`$6 = 2 \times 3$, $8 = 2^3$, $12 = 2^2 \times 3$ and $18 = 2 \times 3^2$.`, r`LCM: $2^3 \times 3^2 = 72$ minutes, which is 1 hour 12 minutes.`, "They next ring together at 10:12 am."],
      "6 and 12 add nothing new, so use the LCM of 8 and 18, which is 72 minutes: 10:12 am.", "HCF and LCM", { trap: [0, "9:36 am is 36 minutes later, which is not a multiple of 8."] }),

    q("ns-h1", r`What is the remainder when $2^{100}$ is divided by 7?`, ["1", "2", "4", "6"], 1,
      [r`$2^3 = 8$, which leaves 1 when divided by 7.`, r`$100 = 3 \times 33 + 1$, so $2^{100}$ is a power of 8 times 2.`, r`The remainder is $1 \times 2 = 2$.`],
      r`Remainders repeat every 3 steps: 2, 4, 1. $100$ leaves 1 on division by 3, so the first one, 2.`, "Remainders behave"),
    q("ns-h2", "How many zeros are at the end of 100! (100 factorial)?", ["20", "10", "25", "24"], 3,
      [r`Each zero needs a 2 and a 5, and fives are scarcer.`, r`Multiples of 5: $100 \div 5 = 20$. Multiples of 25 give one more each: $100 \div 25 = 4$.`, r`$20 + 4 = 24$.`],
      r`$100 \div 5 = 20$, then $20 \div 5 = 4$. Total $20 + 4 = 24$.`, "Zeros at the end of n!", { trap: [0, "20 misses the second 5 inside 25, 50, 75 and 100."] }),
    q("ns-h3", "What is the smallest number that leaves remainders 3, 4 and 5 when divided by 5, 6 and 7?", ["208", "212", "210", "103"], 0,
      [r`Each remainder is 2 less than its divisor.`, r`So the number plus 2 is divisible by 5, 6 and 7. Their LCM is $5 \times 6 \times 7 = 210$.`, r`$210 - 2 = 208$.`],
      r`$210 - 2 = 208$.`, "Same shortfall", { trap: [1, "212 adds the 2 instead of taking it away."] }),
    q("ns-h4", "A number leaves a remainder of 64 when divided by 221. What remainder does it leave when divided by 13?", ["0", "4", "12", "11"], 2,
      [r`$221 = 13 \times 17$, so that part leaves nothing when divided by 13.`, r`Only the 64 matters: $64 = 13 \times 4 + 12$. The remainder is 12.`],
      r`$64 - 52 = 12$.`, "Remainders behave", { trap: [1, "4 is the quotient of 64 by 13, not the remainder."] }),
    q("ns-h5", "Two numbers add up to 528 and their HCF is 33. How many such pairs are there?", ["2", "3", "8", "4"], 3,
      [r`Write them as $33a$ and $33b$, where $a$ and $b$ share no factor.`, r`$a + b = 528 \div 33$, and $528 \div 33 = 16$.`, "Pairs with sum 16 and no common factor: 1 and 15, 3 and 13, 5 and 11, 7 and 9. That makes 4."],
      r`Both must be odd, and every odd pair that adds to 16 shares no factor, giving 4 pairs.`, "HCF and LCM", { trap: [2, "8 counts pairs such as 2 and 14, which share a factor and make the HCF larger."] }),
  ],
};
