import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const interest: Topic = {
  slug: "interest",
  summary: "Simple interest grows by the same amount each year. Compound interest grows on what has already been added.",
  concept: [
    {
      title: "Simple interest stays flat",
      body: [r`Simple interest is always worked out on the original **principal**, so every year adds the same amount. ₹1,000 at $5\%$ adds ₹50 each year.`],
    },
    {
      title: "Compound interest is a multiplier",
      body: [r`Compound interest is added to the balance, and the next year’s interest is worked out on the new balance. At $10\%$ the balance is multiplied by $1.1$ every year.`],
    },
    {
      title: "Compounding more often",
      body: [r`If interest is added every half-year, halve the yearly rate and double the number of periods. $10\%$ a year for 1 year becomes $5\%$ for 2 periods.`],
    },
  ],
  examples: [
    {
      question: "Find the simple and compound interest on ₹5,000 at 10% a year for 2 years.",
      steps: [
        r`Simple: $5000 \times 0.1 \times 2 = 1000$.`,
        r`Compound: $5000 \times 1.1 \times 1.1 = 6050$, and $6050 - 5000 = 1050$.`,
        r`The extra ₹50 is one year’s interest on the first year’s ₹500.`,
      ],
      answer: "₹1,000 simple and ₹1,050 compound",
    },
  ],
  formulas: [
    { name: "Simple interest", tex: r`SI = \frac{P \times R \times T}{100}`, note: "R is the yearly rate in per cent, T is in years." },
    { name: "Compound amount", tex: r`A = P\left(1 + \frac{R}{100}\right)^n`, note: "Subtract P to get the interest." },
    { name: "Gap over 2 years", tex: r`CI - SI = P\left(\frac{R}{100}\right)^2`, note: "Same principal and rate, compounded yearly." },
    { name: "Gap over 3 years", tex: r`CI - SI = P\left(\frac{R}{100}\right)^2\left(3 + \frac{R}{100}\right)`, note: "Same principal and rate, compounded yearly." },
  ],
  shortcuts: [
    {
      name: "Year-on-year ratio",
      how: "With compound interest, one year’s amount divided by the previous year’s gives the multiplier directly.",
      example: r`₹2,420 after 2 years and ₹2,662 after 3: $2662 \div 2420 = 1.1$, so the rate is 10%.`,
      limits: "Only for compound interest. With simple interest, subtract the amounts instead.",
    },
    {
      name: "Times over, not rupees",
      how: r`If money doubles in $n$ years at compound interest, it becomes 4 times in $2n$ years and 8 times in $3n$ years.`,
      example: r`Doubles in 6 years, so it is $2 \times 2 = 4$ times after 12 years.`,
      limits: "Only for compound interest. With simple interest, doubling in n years means 3 times in 2n years.",
    },
  ],
  traps: [
    { mistake: "Giving the amount when the question asks for interest.", fix: "Amount includes the principal. Interest is only the extra." },
    { mistake: "Using the yearly rate for half-yearly compounding.", fix: r`$10\%$ a year, compounded half-yearly, gives $1.05 \times 1.05 = 1.1025$ in a year, not 1.1.` },
    { mistake: "Treating a doubling time the same for both kinds.", fix: "Under simple interest, equal times add equal amounts. Under compound interest, equal times multiply by equal factors." },
  ],
  questions: [
    q("in-e1", "What is the simple interest on ₹5,000 at 8% a year for 3 years?", ["₹1,200", "₹400", "₹1,299", "₹6,200"], 0,
      [r`$\frac{5000 \times 8 \times 3}{100} = 1200$.`, "The interest is ₹1,200."],
      r`One year is $5000 \times 0.08 = 400$, and $400 \times 3 = 1200$.`, "Simple interest", { trap: [3, "₹6,200 is the total amount, not the interest."] }),
    q("in-e2", "What is the compound interest on ₹10,000 at 10% a year for 2 years, compounded yearly?", ["₹2,000", "₹12,100", "₹2,100", "₹2,200"], 2,
      [r`Amount: $10000 \times 1.1 \times 1.1 = 12100$.`, r`Interest: $12100 - 10000 = 2100$, or ₹2,100.`],
      r`Two rises of $10\%$ make $21\%$, and $10000 \times 0.21 = 2100$.`, "Compound interest is a multiplier", { trap: [0, "₹2,000 is the simple interest."] }),
    q("in-e3", "At what yearly rate of simple interest does a sum double in 8 years?", ["8%", "10%", "25%", "12.5%"], 3,
      [r`To double, the interest must equal the principal, or $100\%$ of it.`, r`Over 8 years that is $100 \div 8 = 12.5$ per cent a year. The rate is 12.5%.`],
      r`$100 \div 8 = 12.5$.`, "Simple interest stays flat"),
    q("in-e4", "A sum earns ₹540 as simple interest in 3 years at 6% a year. What is the sum?", ["₹2,700", "₹3,000", "₹3,240", "₹9,000"], 1,
      [r`Three years at $6\%$ is $18\%$ of the sum.`, r`$540 \div 0.18 = 3000$, so the sum is ₹3,000.`],
      r`One year’s interest is $540 \div 3 = 180$, and $180 \div 0.06 = 3000$.`, "Simple interest", { trap: [3, "₹9,000 treats all ₹540 as a single year’s interest."] }),
    q("in-e5", "₹4,000 is lent at 5% simple interest a year. What amount is due after 4 years?", ["₹4,200", "₹800", "₹4,800", "₹5,000"], 2,
      [r`Interest: $4000 \times 0.05 \times 4 = 800$.`, r`Amount: $4000 + 800 = 4800$, or ₹4,800.`],
      r`Four years at $5\%$ is $20\%$: $4000 \times 1.2 = 4800$.`, "Simple interest", { trap: [1, "₹800 is only the interest."] }),

    q("in-m1", "The difference between compound and simple interest on a sum for 2 years at 10% a year is ₹50. What is the sum?", ["₹2,500", "₹5,000", "₹500", "₹10,000"], 1,
      [r`Over 2 years the gap is $P \times 0.1 \times 0.1$, or $0.01P$.`, r`$50 \div 0.01 = 5000$, so the sum is ₹5,000.`],
      r`The gap is $1\%$ of the sum, so $50 \times 100 = 5000$.`, "Gap over 2 years"),
    q("in-m2", "₹8,000 is invested at 10% a year, compounded half-yearly. What is the amount after 1 year?", ["₹8,820", "₹8,800", "₹9,680", "₹8,400"], 0,
      [r`Each half-year adds $5\%$, and there are 2 half-years.`, r`$8000 \times 1.05 \times 1.05 = 8820$, or ₹8,820.`],
      r`Two rises of $5\%$ make $10.25\%$: $8000 \times 1.1025 = 8820$.`, "Compounding more often", { trap: [1, "₹8,800 compounds only once in the year."] }),
    q("in-m3", "At simple interest, a sum becomes ₹7,000 in 2 years and ₹8,500 in 5 years. What is the sum?", ["₹5,500", "₹6,500", "₹5,000", "₹6,000"], 3,
      [r`Three years add $8500 - 7000 = 1500$, so each year adds $1500 \div 3 = 500$.`, r`Two years added $1000$, so the sum is $7000 - 1000 = 6000$, or ₹6,000.`],
      r`$7000 - 2 \times 500 = 6000$.`, "Simple interest stays flat"),
    q("in-m4", "At compound interest, a sum becomes ₹4,840 in 2 years and ₹5,324 in 3 years. What is the yearly rate?", ["9%", "10%", "11%", "12%"], 1,
      [r`The third year multiplies ₹4,840 into ₹5,324.`, r`$\frac{5324 - 4840}{4840} \times 100\% = 10\%$.`],
      r`$5324 \div 4840 = 1.1$, so the rate is 10%.`, "Year-on-year ratio"),
    q("in-m5", "A sum doubles in 5 years at compound interest. In how many years does it become 8 times itself?", ["20 years", "40 years", "15 years", "35 years"], 2,
      [r`Every 5 years the sum is multiplied by 2.`, r`$8 = 2 \times 2 \times 2$, so it needs three such periods: $3 \times 5 = 15$ years.`],
      r`$8$ is $2^3$, so $3 \times 5 = 15$ years.`, "Times over, not rupees", { trap: [3, "35 years is the answer for simple interest, where each 5 years adds one more principal."] }),

    q("in-h1", "The difference between compound and simple interest on a sum for 3 years at 10% a year is ₹93. What is the sum?", ["₹9,300", "₹3,100", "₹2,790", "₹3,000"], 3,
      [r`Take ₹1,000. Compound interest: $1000 \times 1.1^3 - 1000 = 331$. Simple interest: $300$.`, r`The gap is $331 - 300 = 31$ on every $1000$.`, r`$93 \div 31 = 3$, so the sum is $3 \times 1000 = 3000$, or ₹3,000.`],
      r`At $10\%$ the 3-year gap is $3.1\%$: $93 \div 0.031 = 3000$.`, "Gap over 3 years", { trap: [0, "₹9,300 uses the 2-year gap of 1%."] }),
    q("in-h2", "₹10,000 is lent, part at 8% and the rest at 10% simple interest a year. The interest for one year is ₹920. How much was lent at 10%?", ["₹4,000", "₹6,000", "₹5,000", "₹6,400"], 1,
      [r`If all of it were at $8\%$, the interest would be $800$.`, r`The extra $920 - 800 = 120$ comes from the additional $2\%$ on the second part.`, r`$120 \div 0.02 = 6000$, so ₹6,000 was lent at 10%.`],
      r`The average rate is $9.2\%$. It is $1.2$ above 8 out of a gap of 2, so $10000 \times \frac{1.2}{2} = 6000$.`, "Simple interest", { trap: [0, "₹4,000 is the part lent at 8%."] }),
    q("in-h3", "On a certain sum for 2 years at the same rate, simple interest is ₹1,200 and compound interest is ₹1,260. What is the sum?", ["₹6,000", "₹12,000", "₹10,000", "₹5,000"], 0,
      [r`Simple interest for one year is $1200 \div 2 = 600$.`, r`The extra $1260 - 1200 = 60$ is one year’s interest on that 600, so the rate is $\frac{60}{600} \times 100\% = 10\%$.`, r`The sum is $600 \div 0.1 = 6000$, or ₹6,000.`],
      r`Rate is $60 \div 600 = 0.1$, so the sum is $600 \div 0.1 = 6000$.`, "Gap over 2 years", { trap: [1, "₹12,000 divides the two-year interest by the yearly rate."] }),
    q("in-h4", "A loan of ₹4,200 at 10% a year compound interest is repaid in 2 equal yearly instalments, the first after one year. How much is each instalment?", ["₹2,100", "₹2,310", "₹2,420", "₹2,541"], 2,
      [r`After year 1 the debt is $4200 \times 1.1 = 4620$. Pay $x$, leaving $4620 - x$.`, r`After year 2 it is $1.1(4620 - x)$, and this must equal $x$.`, r`$5082 = 2.1x$, so $x = 5082 \div 2.1 = 2420$, or ₹2,420.`],
      r`$\frac{4200 \times 1.21}{2.1} = 2420$.`, "Compound amount", { trap: [0, "₹2,100 splits the loan in half and leaves out the interest."] }),
    q("in-h5", "The rates of compound interest for three years in a row are 5%, 10% and 20%. A sum grows to ₹13,860. What was the sum?", ["₹10,250", "₹10,500", "₹9,900", "₹10,000"], 3,
      [r`The multiplier over the three years is $1.05 \times 1.1 \times 1.2 = 1.386$.`, r`$13860 \div 1.386 = 10000$, so the sum was ₹10,000.`],
      r`Undo one year at a time: $13860 \div 1.2 = 11550$, then $11550 \div 1.1 = 10500$, then $10500 \div 1.05 = 10000$.`, "Compound interest is a multiplier", { trap: [1, "₹10,500 is the amount after the first year."] }),
  ],
};
