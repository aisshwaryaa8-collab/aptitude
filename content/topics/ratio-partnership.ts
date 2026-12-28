import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const ratioPartnership: Topic = {
  slug: "ratio-partnership",
  summary: "Comparing and sharing quantities, and splitting profit between partners.",
  concept: [
    {
      title: "A ratio counts equal parts",
      body: [
        r`If $A : B = 3 : 5$, then A has 3 parts and B has 5 parts of the **same** size. Find the value of one part and everything else follows.`,
        r`Multiplying or dividing every term by the same number leaves a ratio unchanged. Adding the same number to each term does not.`,
      ],
    },
    {
      title: "Joining two ratios",
      body: [
        r`To join $A : B = 2 : 3$ and $B : C = 4 : 5$, make B the same in both. Multiply the first by 4 and the second by 3 to get $8 : 12$ and $12 : 15$, so $A : B : C = 8 : 12 : 15$.`,
      ],
    },
    {
      title: "Profit follows money and time",
      body: [
        r`Partners share profit in the ratio of **capital × time**. ₹2,000 for 6 months counts the same as ₹1,000 for 12 months, because $2000 \times 6 = 1000 \times 12$.`,
      ],
    },
  ],
  examples: [
    {
      question: "A invests ₹3,000 for 12 months and B invests ₹4,000 for 6 months. How is a profit of ₹2,500 shared?",
      steps: [
        r`A counts for $3000 \times 12 = 36000$ and B for $4000 \times 6 = 24000$.`,
        r`The ratio is $36 : 24$, or $3 : 2$.`,
        r`A gets $2500 \times \frac{3}{5} = 1500$ and B gets $2500 \times \frac{2}{5} = 1000$.`,
      ],
      answer: "A gets ₹1,500 and B gets ₹1,000",
    },
  ],
  formulas: [
    { name: "Sharing in a ratio", tex: r`\text{share of } a = \frac{a}{a + b} \times \text{total}`, note: "Divide by the sum of all the parts." },
    { name: "Equal products", tex: r`a : b = c : d \iff ad = bc`, note: "Cross-multiply to find a missing term." },
    { name: "Mean proportional", tex: r`\sqrt{ab}`, note: "The middle term x in a : x = x : b." },
    { name: "Partnership", tex: r`\frac{\text{profit}_A}{\text{profit}_B} = \frac{C_A \times T_A}{C_B \times T_B}`, note: "Capital times months for each partner." },
  ],
  shortcuts: [
    {
      name: "Value of one part",
      how: "Match the number you are given to its count of parts, divide, then scale to what is asked.",
      example: r`$A : B = 5 : 3$ and A has 40 more. The gap is 2 parts, so one part is $40 \div 2 = 20$ and the total is $20 \times 8 = 160$.`,
      limits: "Always works when all parts have the same size.",
    },
    {
      name: "Coins: count times value",
      how: r`Turn a ratio of coin **numbers** into a ratio of **values** by multiplying each term by the coin's value.`,
      example: r`₹1, ₹2 and ₹5 coins in the ratio $3 : 2 : 1$ are worth $3 : 4 : 5$.`,
      limits: "Only for ratios of numbers. If the ratio is already one of values, divide instead.",
    },
    {
      name: "Equal multiples",
      how: r`If $2A = 3B = 4C$, take the LCM of the multipliers and divide it by each one.`,
      example: r`The LCM of 2, 3 and 4 is $12$, so $A : B : C = 6 : 4 : 3$.`,
      limits: "Only when the multiples are equal to each other.",
    },
  ],
  traps: [
    { mistake: "Reading 2A = 3B as A : B = 2 : 3.", fix: r`It is the other way round. If $2A = 3B$, then $A : B = 3 : 2$.` },
    { mistake: "Adding the same number to both terms and keeping the ratio.", fix: r`$2 : 3$ with 1 added to each is $3 : 4$, a different ratio.` },
    { mistake: "Splitting profit by capital when the times differ.", fix: "Multiply each capital by its months first. A partner who joins late counts for less." },
  ],
  questions: [
    q("rp-e1", "₹1,800 is divided between A and B in the ratio 4 : 5. How much does B get?", ["₹800", "₹900", "₹1,000", "₹1,200"], 2,
      [r`There are $4 + 5 = 9$ parts, so one part is $1800 \div 9 = 200$.`, r`B gets $5 \times 200 = 1000$, or ₹1,000.`],
      r`$1800 \times \frac{5}{9} = 1000$.`, "Sharing in a ratio", { trap: [0, "₹800 is A’s share."] }),
    q("rp-e2", "If A : B = 2 : 3 and B : C = 4 : 5, what is A : C?", ["2 : 5", "8 : 15", "3 : 4", "6 : 5"], 1,
      [r`Make B equal: $A : B = 8 : 12$ and $B : C = 12 : 15$.`, r`So A : C is 8 : 15.`],
      r`Multiply the fractions: $\frac{2}{3} \times \frac{4}{5} = \frac{8}{15}$.`, "Joining two ratios",
      { trap: [0, "2 : 5 takes the outside terms without making B equal first."] }),
    q("rp-e3", "What number must replace x in 6 : 9 = 14 : x?", ["17", "18", "21", "24"], 2,
      [r`Cross-multiply: $6x = 9 \times 14$, and $9 \times 14 = 126$.`, r`$x = 126 \div 6 = 21$.`],
      r`$9$ is $1.5$ times $6$, so $x = 14 \times 1.5 = 21$.`, "Equal products",
      { trap: [0, "17 adds 3 to 14, but ratios multiply, they don’t add."] }),
    q("rp-e4", "A and B invest ₹12,000 and ₹18,000 for the same time. How much of a ₹5,000 profit does A get?", ["₹2,000", "₹3,000", "₹2,500", "₹1,500"], 0,
      [r`Times are equal, so share by capital: $12 : 18$, which is $2 : 3$.`, r`A gets $5000 \times \frac{2}{5} = 2000$, or ₹2,000.`],
      r`$5000 \div 5 = 1000$ a part, and A has 2 parts: $1000 \times 2 = 2000$.`, "Partnership",
      { trap: [1, "₹3,000 is B’s share."] }),
    q("rp-e5", "What is the mean proportional between 4 and 25?", ["14.5", "10", "12", "20"], 1,
      [r`Let it be $x$ with $4 : x = x : 25$, so $x^2 = 4 \times 25$.`, r`$x^2 = 100$, so $x = 10$.`],
      r`$\sqrt{4 \times 25}$ is $2 \times 5 = 10$.`, "Mean proportional", { trap: [0, "14.5 is the ordinary average of the two."] }),

    q("rp-m1", "Two numbers are in the ratio 3 : 5. If 9 is added to each, the ratio becomes 3 : 4. What is the larger number?", ["9", "15", "20", "25"], 1,
      [r`Let the numbers be $3x$ and $5x$. Then $4(3x + 9) = 3(5x + 9)$.`, r`$12x + 36 = 15x + 27$, so $3x = 9$ and $x = 3$.`, r`The larger is $5 \times 3 = 15$.`],
      r`Test the options: $15$ pairs with $9$, and $\frac{9 + 9}{15 + 9} = \frac{3}{4}$. The larger is 15.`, "A ratio counts equal parts",
      { trap: [0, "9 is the smaller number."] }),
    q("rp-m2", "A bag has ₹1, ₹2 and ₹5 coins in the ratio 5 : 6 : 3 by number. The total is ₹320. How many ₹2 coins are there?", ["50", "72", "30", "60"], 3,
      [r`By value the ratio is $5 : 12 : 15$, which adds up to $32$ parts.`, r`One part is $320 \div 32 = 10$.`, r`The number of ₹2 coins is $6 \times 10 = 60$.`],
      r`One set of $5$, $6$ and $3$ coins is worth 32 rupees. There are $320 \div 32 = 10$ sets, so $6 \times 10 = 60$.`, "Coins: count times value"),
    q("rp-m3", "If 2A = 3B = 4C, what is A : B : C?", ["6 : 4 : 3", "2 : 3 : 4", "4 : 3 : 2", "3 : 4 : 6"], 0,
      [r`Let each be equal to $12$, the LCM of 2, 3 and 4.`, r`Then $A = 6$, $B = 4$ and $C = 3$, so the ratio is 6 : 4 : 3.`],
      r`Divide $12$ by each multiplier: 6 : 4 : 3.`, "Equal multiples",
      { trap: [1, "2 : 3 : 4 copies the multipliers. The one with the biggest multiplier must be the smallest."] }),
    q("rp-m4", "A starts a business with ₹8,000. After 4 months B joins with ₹12,000. What is B’s share of a ₹9,000 profit at the end of the year?", ["₹5,400", "₹4,500", "₹4,000", "₹6,000"], 1,
      [r`A: $8000 \times 12 = 96000$. B is in for 8 months: $12000 \times 8 = 96000$.`, r`The products are equal, so the profit is split equally.`, r`B gets $9000 \div 2 = 4500$, or ₹4,500.`],
      r`$8 \times 12 = 12 \times 8$, so each gets half: $9000 \div 2 = 4500$.`, "Profit follows money and time",
      { trap: [0, "₹5,400 shares by capital alone and forgets that B joined late."] }),
    q("rp-m5", "The incomes of P and Q are in the ratio 5 : 4 and their spending is in the ratio 3 : 2. Each saves ₹1,600. What is P’s income?", ["₹3,200", "₹4,800", "₹4,000", "₹5,000"], 2,
      [r`Let incomes be $5x$ and $4x$, and spending $3y$ and $2y$.`, r`$5x - 3y = 1600$ and $4x - 2y = 1600$. Subtracting gives $x = y$.`, r`Then $2x = 1600$, so $x = 800$ and P earns $5 \times 800 = 4000$, or ₹4,000.`],
      r`Both terms drop by the same 2 parts, so 2 parts are $1600$ and 5 parts are $800 \times 5 = 4000$.`, "Value of one part",
      { trap: [0, "₹3,200 is Q’s income."] }),

    q("rp-h1", "A mixture of 40 litres has milk and water in the ratio 3 : 1. How much water must be added to make the ratio 2 : 1?", ["10 litres", "4 litres", "6 litres", "5 litres"], 3,
      [r`Milk is $40 \times \frac{3}{4} = 30$ litres and water is $40 - 30 = 10$ litres.`, r`Milk stays at 30, so for $2 : 1$ the water must be $30 \div 2 = 15$ litres.`, r`Add $15 - 10 = 5$ litres.`],
      r`Milk is fixed at $30$, so water goes from $10$ to $15$: add 5 litres.`, "A ratio counts equal parts"),
    q("rp-h2", "A, B and C start a business. A invests twice as much as B, and B invests three times as much as C. The yearly profit is ₹30,000. What is B’s share?", ["₹3,000", "₹9,000", "₹10,000", "₹18,000"], 1,
      [r`Let C invest $1$. Then B invests $3$ and A invests $6$.`, r`The parts add up to $6 + 3 + 1 = 10$.`, r`B gets $30000 \times \frac{3}{10} = 9000$, or ₹9,000.`],
      r`Ratio $6 : 3 : 1$, one part is $3000$, so B gets $3000 \times 3 = 9000$.`, "Partnership",
      { trap: [3, "₹18,000 is A’s share."] }),
    q("rp-h3", "A and B invest in the ratio 3 : 2. If 5% of the profit goes to charity and A’s share is ₹8,550, what is the total profit?", ["₹14,250", "₹14,500", "₹15,000", "₹15,750"], 2,
      [r`A’s share is $\frac{3}{5}$ of what is left, so what is left is $8550 \times \frac{5}{3} = 14250$.`, r`That is $95\%$ of the profit: $14250 \div 0.95 = 15000$, or ₹15,000.`],
      r`A gets $0.6 \times 0.95 = 0.57$ of the total, and $8550 \div 0.57 = 15000$.`, "Partnership",
      { trap: [0, "₹14,250 is the profit left after charity."] }),
    q("rp-h4", "A starts with ₹6,000 and B with ₹8,000. After 6 months A adds ₹4,000 and B takes out ₹2,000. In what ratio is the yearly profit shared, A to B?", ["8 : 7", "5 : 3", "3 : 4", "7 : 8"], 0,
      [r`A: $6000 \times 6 + 10000 \times 6 = 96000$.`, r`B: $8000 \times 6 + 6000 \times 6 = 84000$.`, r`$96 : 84$ simplifies to 8 : 7.`],
      r`Both halves last 6 months, so just add the capitals: $16 : 14$, or 8 : 7.`, "Profit follows money and time",
      { trap: [2, "3 : 4 uses only the starting amounts."] }),
    q("rp-h5", "From ₹7,300, a sum of ₹1,600 is kept aside. The rest is shared among A, B and C. A gets one and a half times as much as B, and B gets one and a half times as much as C. What is A’s share?", ["₹1,200", "₹1,800", "₹2,700", "₹3,000"], 2,
      [r`The amount shared is $7300 - 1600 = 5700$.`, r`Let C get $4$ parts. B gets $6$ and A gets $9$, a total of $19$ parts.`, r`One part is $5700 \div 19 = 300$, so A gets $9 \times 300 = 2700$, or ₹2,700.`],
      r`$9 : 6 : 4$ makes 19 parts of $5700 \div 19 = 300$. A gets $300 \times 9 = 2700$.`, "Joining two ratios",
      { trap: [1, "₹1,800 is B’s share."] }),
  ],
};
