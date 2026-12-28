import type { Topic } from "@/lib/types";

const r = String.raw;

export const percentages: Topic = {
  slug: "percentages",
  summary:
    "The base for profit and loss, interest, mixtures and data interpretation. Learn this one first.",
  concept: [
    {
      title: "Per cent means out of 100",
      body: [
        r`$35\%$ is another way to write $\frac{35}{100}$. So “35% of 240” means $\frac{35}{100} \times 240$.`,
        r`A percentage means nothing until you know what it is a percentage **of**. That quantity is the **base**. Most wrong answers in this topic come from using the wrong base.`,
      ],
    },
    {
      title: "A percentage change is a multiplier",
      body: [
        r`Raising a value by $20\%$ leaves you with $120\%$ of it, so multiply by $1.2$. Cutting it by $20\%$ leaves $80\%$, so multiply by $0.8$.`,
        r`For several changes in a row, multiply the multipliers. Never add the percentages: each change acts on a new base.`,
      ],
    },
    {
      title: "To go backwards, divide",
      body: [
        r`If you know the value **after** a change, divide by the multiplier to get the original. A price that is ₹920 after a $15\%$ rise was $920 \div 1.15 = 800$ rupees before it.`,
      ],
    },
  ],
  examples: [
    {
      question: r`A phone costs ₹12,000. Its price rises by 10% and then falls by 25%. What is the final price?`,
      steps: [
        r`Write each change as a multiplier: $1.1$ for the rise and $0.75$ for the fall.`,
        r`Multiply once: $1.1 \times 0.75 = 0.825$.`,
        r`Apply it to the starting price: $12000 \times 0.825 = 9900$.`,
      ],
      answer: "₹9,900",
    },
  ],
  formulas: [
    {
      name: "Percentage of a number",
      tex: r`x\% \text{ of } N = \frac{x}{100} \times N`,
      note: "The word “of” means multiply.",
    },
    {
      name: "One number as a percentage of another",
      tex: r`\frac{\text{part}}{\text{whole}} \times 100\%`,
      note: "The whole is whatever follows “of”.",
    },
    {
      name: "Percentage change",
      tex: r`\frac{\text{new} - \text{old}}{\text{old}} \times 100\%`,
      note: "Always divide by the old value.",
    },
    {
      name: "Two changes in a row",
      tex: r`\left(a + b + \frac{ab}{100}\right)\%`,
      note: "Use a minus sign for a decrease.",
    },
    {
      name: "Undoing a rise of r%",
      tex: r`\frac{r}{100 + r} \times 100\%`,
      note: "The cut that brings a raised value back to where it was.",
    },
    {
      name: "Undoing a fall of r%",
      tex: r`\frac{r}{100 - r} \times 100\%`,
      note: "The rise that brings a reduced value back to where it was.",
    },
  ],
  table: {
    title: "Fractions worth memorising",
    note: "Knowing these turns many percentage questions into one small division.",
    rows: [
      [r`\frac{1}{2}`, r`50\%`],
      [r`\frac{1}{3}`, r`33\tfrac{1}{3}\%`],
      [r`\frac{1}{4}`, r`25\%`],
      [r`\frac{1}{5}`, r`20\%`],
      [r`\frac{1}{6}`, r`16\tfrac{2}{3}\%`],
      [r`\frac{1}{7}`, r`14\tfrac{2}{7}\%`],
      [r`\frac{1}{8}`, r`12\tfrac{1}{2}\%`],
      [r`\frac{1}{9}`, r`11\tfrac{1}{9}\%`],
      [r`\frac{1}{10}`, r`10\%`],
      [r`\frac{1}{11}`, r`9\tfrac{1}{11}\%`],
      [r`\frac{1}{12}`, r`8\tfrac{1}{3}\%`],
      [r`\frac{3}{8}`, r`37\tfrac{1}{2}\%`],
    ],
  },
  shortcuts: [
    {
      name: "Build from 10%",
      how: r`Move the decimal point one place to get $10\%$, then scale. $5\%$ is half of it and $1\%$ is a tenth of it.`,
      example: r`$35\%$ of $240$: ten per cent is $24$, so the answer is $24 \times 3.5 = 84$.`,
      limits: "Works for any percentage. Slower than a fraction when the percentage is one from the table.",
    },
    {
      name: "Swap the two numbers",
      how: r`$x\%$ of $y$ equals $y\%$ of $x$. Swap when the other way round is easier.`,
      example: r`$16\%$ of $25$ is the same as $25\%$ of $16$, and $16 \div 4 = 4$.`,
      limits: "Always true, but it only saves time when one of the numbers is a friendly percentage such as 25 or 50.",
    },
    {
      name: "Assume 100",
      how: r`When a question gives only percentages, call the starting value $100$ and follow the changes.`,
      example: r`Up $20\%$, then down $20\%$: $100$ becomes $120$, then $120 \times 0.8 = 96$. That is a $4\%$ fall.`,
      limits: "Only when the answer is itself a percentage or ratio. If real amounts are given, scale back to them at the end.",
    },
    {
      name: "Equal rise and fall",
      how: r`A rise of $x\%$ and a fall of $x\%$, in either order, always leave a net **fall** of $\frac{x^2}{100}\%$.`,
      example: r`For $30\%$: $\frac{30 \times 30}{100} = 9$, so the value drops by $9\%$.`,
      limits: "Only when both percentages are the same. Otherwise use the two-change formula.",
    },
  ],
  traps: [
    {
      mistake: "Adding percentages that act one after another.",
      fix: r`Two rises of $10\%$ make $21\%$, not $20\%$, because $1.1 \times 1.1 = 1.21$.`,
    },
    {
      mistake: "Assuming “25% more” one way means “25% less” the other way.",
      fix: r`The base changes. If A is $25\%$ more than B, then B is $20\%$ less than A, because $\frac{25}{125} = 20\%$.`,
    },
    {
      mistake: "Mixing up per cent and percentage points.",
      fix: r`A rate that goes from $40\%$ to $50\%$ rises by 10 percentage points, but by $\frac{10}{40} = 25\%$ of its old value.`,
    },
    {
      mistake: "Taking the percentage of the final value to find the original.",
      fix: r`If ₹920 is the price after a $15\%$ rise, do not take $15\%$ off ₹920. Divide: $920 \div 1.15 = 800$.`,
    },
  ],
  questions: [
    // ---------- Easy ----------
    {
      id: "pct-e1",
      level: "easy",
      text: "What is 35% of 240?",
      options: ["72", "80", "84", "96"],
      answer: 2,
      steps: [
        r`“Of” means multiply: $\frac{35}{100} \times 240$.`,
        r`$\frac{35 \times 240}{100} = \frac{8400}{100} = 84$.`,
      ],
      fastest: r`$10\%$ of $240$ is $24$. Then $24 \times 3.5 = 84$.`,
      lesson: "Per cent means out of 100",
    },
    {
      id: "pct-e2",
      level: "easy",
      text: "A student scores 432 marks out of 600. What percentage is that?",
      options: ["72%", "74%", "76%", "78%"],
      answer: 0,
      steps: [
        r`Divide the marks scored by the total marks: $\frac{432}{600}$.`,
        r`Turn it into a percentage: $\frac{432}{600} \times 100\% = 72\%$.`,
      ],
      fastest: r`Out of $600$, each per cent is $6$ marks, so $432 \div 6 = 72$. The answer is 72%.`,
      lesson: "One number as a percentage of another",
    },
    {
      id: "pct-e3",
      level: "easy",
      text: "The price of a shirt is ₹800. It is raised by 15%. What is the new price?",
      options: ["₹815", "₹920", "₹935", "₹960"],
      answer: 1,
      steps: [
        r`Find the rise: $\frac{15}{100} \times 800 = 120$.`,
        r`Add it to the old price: $800 + 120 = 920$. The new price is ₹920.`,
      ],
      fastest: r`Multiply once: $800 \times 1.15 = 920$, which is ₹920.`,
      trap: { option: 0, text: "₹815 adds 15 rupees instead of 15 per cent." },
      lesson: "A percentage change is a multiplier",
    },
    {
      id: "pct-e4",
      level: "easy",
      text: "If 40% of a number is 64, what is the number?",
      options: ["25.6", "128", "160", "256"],
      answer: 2,
      steps: [
        r`Let the number be $N$. Then $0.4 \times N = 64$.`,
        r`Divide both sides by $0.4$: $N = 64 \div 0.4 = 160$.`,
      ],
      fastest: r`$40\%$ is $64$, so $10\%$ is $64 \div 4 = 16$, and $100\%$ is $16 \times 10 = 160$.`,
      trap: { option: 0, text: "25.6 is 40% of 64. The question says 64 is already the 40%." },
      lesson: "Per cent means out of 100",
    },
    {
      id: "pct-e5",
      level: "easy",
      text: "18 is what per cent of 45?",
      options: ["27%", "40%", "60%", "250%"],
      answer: 1,
      steps: [
        r`The whole is the number after “of”, so it is $45$.`,
        r`$\frac{18}{45} \times 100\% = \frac{2}{5} \times 100\% = 40\%$.`,
      ],
      fastest: r`Cancel first: $\frac{18}{45} = \frac{2}{5}$, and $\frac{2}{5} = 40\%$.`,
      trap: { option: 3, text: "250% comes from dividing 45 by 18, which uses the wrong whole." },
      lesson: "One number as a percentage of another",
    },

    // ---------- Medium ----------
    {
      id: "pct-m1",
      level: "medium",
      text: "Asha earns 25% more than Bala. By what per cent is Bala’s salary less than Asha’s?",
      options: ["15%", "20%", "25%", r`$33\tfrac{1}{3}\%$`],
      answer: 1,
      steps: [
        r`Let Bala earn $100$. Then Asha earns $125$.`,
        r`Bala earns $125 - 100 = 25$ less than Asha.`,
        r`The comparison is with Asha, so the base is $125$: $\frac{25}{125} \times 100\% = 20\%$.`,
      ],
      fastest: r`Use $\frac{r}{100 + r}$ with $r = 25$: $\frac{25}{125} = \frac{1}{5}$, which is 20%.`,
      trap: { option: 2, text: "25% keeps Bala as the base, but the question compares with Asha." },
      lesson: "Undoing a rise of r%",
    },
    {
      id: "pct-m2",
      level: "medium",
      text: "The price of a bag is increased by 20% and the new price is then decreased by 20%. What is the overall change?",
      options: ["No change", "2% decrease", "4% decrease", "4% increase"],
      answer: 2,
      steps: [
        r`Let the price be $100$. After the rise it is $100 \times 1.2 = 120$.`,
        r`The cut acts on $120$: $120 \times 0.8 = 96$.`,
        r`The price went from $100$ to $96$, which is a 4% decrease.`,
      ],
      fastest: r`An equal rise and fall always give a net fall of $\frac{x^2}{100}\%$. Here $\frac{20 \times 20}{100} = 4$, so a 4% decrease.`,
      trap: { option: 0, text: "“No change” assumes both 20% figures use the same base. The second one acts on the higher price." },
      lesson: "Equal rise and fall",
    },
    {
      id: "pct-m3",
      level: "medium",
      text: "The price of sugar rises by 60%. By what per cent must a family cut the quantity it buys so that its spending on sugar stays the same?",
      options: ["37.5%", "40%", "60%", "62.5%"],
      answer: 0,
      steps: [
        r`Spending is price times quantity, and the price is multiplied by $1.6$.`,
        r`To keep spending the same, quantity must be multiplied by $\frac{1}{1.6} = 0.625$.`,
        r`So the family buys $62.5\%$ of the old quantity, a cut of $100 - 62.5 = 37.5$ per cent. The answer is 37.5%.`,
      ],
      fastest: r`Use $\frac{r}{100 + r}$ with $r = 60$: $\frac{60}{160} = \frac{3}{8}$, which is 37.5%.`,
      trap: { option: 3, text: "62.5% is the share the family still buys, not the cut." },
      lesson: "Undoing a rise of r%",
    },
    {
      id: "pct-m4",
      level: "medium",
      text: "The population of a town is 50,000 and grows by 10% every year. What will it be after 2 years?",
      options: ["55,000", "57,500", "60,000", "60,500"],
      answer: 3,
      steps: [
        r`After year 1: $50000 \times 1.1 = 55000$.`,
        r`Year 2 grows from the new figure: $55000 \times 1.1 = 60500$. The population is 60,500.`,
      ],
      fastest: r`Two rises of $10\%$ make $21\%$. Then $50000 \times 1.21 = 60500$, which is 60,500.`,
      trap: { option: 2, text: "60,000 adds 10% twice on the original 50,000 and misses the growth on the growth." },
      lesson: "A percentage change is a multiplier",
    },
    {
      id: "pct-m5",
      level: "medium",
      text: "A candidate must score 40% of the maximum marks to pass. She scores 178 marks and fails by 22 marks. What are the maximum marks?",
      options: ["390", "445", "500", "550"],
      answer: 2,
      steps: [
        r`She missed by $22$, so the pass mark is $178 + 22 = 200$.`,
        r`That is $40\%$ of the maximum, so the maximum is $200 \div 0.4 = 500$.`,
      ],
      fastest: r`Pass mark $178 + 22 = 200$ is $40\%$. Multiply by $2.5$ to reach $100\%$: $200 \times 2.5 = 500$.`,
      trap: { option: 1, text: "445 treats her own score of 178 as the pass mark." },
      lesson: "Per cent means out of 100",
    },

    // ---------- Hard ----------
    {
      id: "pct-h1",
      level: "hard",
      text: "In an election between two candidates, 10% of the votes polled were invalid. The winner got 60% of the valid votes and won by 1,800 votes. How many votes were polled in total?",
      options: ["9,000", "10,000", "11,250", "18,000"],
      answer: 1,
      steps: [
        r`Of the valid votes, the winner got $60\%$ and the loser got $100\% - 60\% = 40\%$.`,
        r`The winning margin is $60\% - 40\% = 20\%$ of the valid votes, and that equals $1800$.`,
        r`Valid votes: $1800 \div 0.2 = 9000$.`,
        r`Valid votes are $90\%$ of the votes polled, so the total is $9000 \div 0.9 = 10000$, or 10,000 votes.`,
      ],
      fastest: r`The margin as a share of all votes is $0.9 \times 0.2 = 0.18$. Then $1800 \div 0.18 = 10000$, which is 10,000.`,
      trap: { option: 0, text: "9,000 is the number of valid votes. The question asks for votes polled." },
      lesson: "Per cent means out of 100",
    },
    {
      id: "pct-h2",
      level: "hard",
      text: "Fresh grapes contain 80% water by weight and dried grapes contain 10% water by weight. How many kilograms of dried grapes can be made from 45 kg of fresh grapes?",
      options: ["8 kg", "9 kg", "10 kg", "12 kg"],
      answer: 2,
      steps: [
        r`Drying removes only water, so the solid part stays the same.`,
        r`Solid in the fresh grapes: $20\%$ of 45 kg, which is $0.2 \times 45 = 9$ kg.`,
        r`In dried grapes that solid is $100\% - 10\% = 90\%$ of the weight.`,
        r`Dried weight: $9 \div 0.9 = 10$, so 10 kg.`,
      ],
      fastest: r`Solid stays equal, so multiply by the ratio of solid shares: $45 \times \frac{20}{90} = 10$, or 10 kg.`,
      trap: { option: 1, text: "9 kg is the solid alone. Dried grapes still hold 10% water." },
      lesson: "Per cent means out of 100",
    },
    {
      id: "pct-h3",
      level: "hard",
      text: "In an exam, 70% of the students passed in English, 65% passed in Mathematics and 20% failed in both. If 330 students passed in both subjects, how many students took the exam?",
      options: ["440", "500", "550", "600"],
      answer: 3,
      steps: [
        r`If $20\%$ failed in both, then $100\% - 20\% = 80\%$ passed in at least one subject.`,
        r`Adding the two pass rates counts “passed both” twice: $70\% + 65\% = 135\%$.`,
        r`Passed in both: $135\% - 80\% = 55\%$.`,
        r`So $55\%$ of the students is $330$, and the total is $330 \div 0.55 = 600$.`,
      ],
      fastest: r`Both $= 70 + 65 - 80 = 55$ per cent. Then $330 \div 55 = 6$ students per one per cent, and $6 \times 100 = 600$.`,
      lesson: "Per cent means out of 100",
    },
    {
      id: "pct-h4",
      level: "hard",
      text: "A 20% fall in the price of rice lets a family buy 5 kg more for ₹800. What is the reduced price per kilogram?",
      options: ["₹32", "₹36", "₹40", "₹45"],
      answer: 0,
      steps: [
        r`Buying the old quantity now costs $20\%$ less, which frees up $0.2 \times 800 = 160$ rupees.`,
        r`Those 160 rupees buy the extra 5 kg at the **reduced** price.`,
        r`Reduced price: $160 \div 5 = 32$, so ₹32 per kg.`,
        r`Check: the old price was $32 \div 0.8 = 40$. The family bought $800 \div 40 = 20$ kg before and $800 \div 32 = 25$ kg now, which is 5 kg more.`,
      ],
      fastest: r`Reduced price is the money saved divided by the extra quantity: $\frac{0.2 \times 800}{5} = 32$, or ₹32.`,
      trap: { option: 2, text: "₹40 is the original price. The question asks for the reduced one." },
      lesson: "A percentage change is a multiplier",
    },
    {
      id: "pct-h5",
      level: "hard",
      text: "Ravi spends 75% of his income. His income rises by 20% and his spending rises by 10%. By what per cent do his savings rise?",
      options: ["10%", "25%", "37.5%", "50%"],
      answer: 3,
      steps: [
        r`Let his income be $100$. He spends $75$ and saves $100 - 75 = 25$.`,
        r`New income: $100 \times 1.2 = 120$. New spending: $75 \times 1.1 = 82.5$.`,
        r`New savings: $120 - 82.5 = 37.5$.`,
        r`Rise in savings: $\frac{37.5 - 25}{25} \times 100\% = 50\%$.`,
      ],
      fastest: r`On an income of $100$, income goes up by $20$ and spending by $7.5$, so savings go up by $20 - 7.5 = 12.5$. Against old savings of $25$: $\frac{12.5}{25} = 50\%$.`,
      trap: { option: 2, text: "37.5% uses the new savings figure as if it were the percentage rise." },
      lesson: "Percentage change",
    },
  ],
};
