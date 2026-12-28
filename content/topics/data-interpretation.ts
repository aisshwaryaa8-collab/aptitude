import type { Given, Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

const sales: Given = {
  table: {
    caption: "Units sold by four branches",
    head: ["Branch", "Jan", "Feb", "Mar", "Apr"],
    rows: [
      ["North", "240", "300", "280", "360"],
      ["South", "320", "260", "340", "300"],
      ["East", "180", "220", "260", "240"],
      ["West", "400", "380", "350", "420"],
    ],
  },
};

const hiring: Given = {
  table: {
    caption: "Hiring at five campuses",
    head: ["Campus", "Applied", "Shortlisted", "Hired"],
    rows: [
      ["A", "800", "320", "80"],
      ["B", "600", "300", "90"],
      ["C", "1,200", "360", "120"],
      ["D", "500", "250", "60"],
      ["E", "900", "270", "100"],
    ],
  },
};

const revenue: Given = {
  passage: ["A company’s total revenue was ₹60 crore in 2023 and ₹75 crore in 2024. The table shows how each year’s revenue was split."],
  table: {
    caption: "Share of revenue by product",
    head: ["Product", "2023", "2024"],
    rows: [
      ["Phones", "40%", "36%"],
      ["Laptops", "25%", "28%"],
      ["Tablets", "20%", "16%"],
      ["Watches", "15%", "20%"],
    ],
  },
};

export const dataInterpretation: Topic = {
  slug: "data-interpretation",
  summary: "Reading tables quickly and doing only the arithmetic the question needs.",
  concept: [
    {
      title: "Read the labels first",
      body: ["Before any number, check the title, the units and what the rows and columns mean. Many wrong answers come from using the wrong row or year."],
    },
    {
      title: "Share is not amount",
      body: [r`A percentage share only becomes an amount when you multiply by its own total. A smaller share of a bigger total can still be more money: $20\%$ of $100$ is $20$, but $18\%$ of $150$ is $27$.`],
    },
    {
      title: "Compare fractions, not raw numbers",
      body: ["Words such as “rate”, “share” and “highest percentage” ask for a fraction. The largest number in the table is often not the answer."],
    },
  ],
  examples: [
    {
      given: { table: { caption: "Students and passes in two schools", head: ["School", "Students", "Passed"], rows: [["P", "250", "200"], ["Q", "400", "300"]] } },
      question: "Which school has the higher pass rate?",
      steps: [
        r`School P: $\frac{200}{250} \times 100\% = 80\%$.`,
        r`School Q: $\frac{300}{400} \times 100\% = 75\%$.`,
        "Q has more passes, but P has the higher rate.",
      ],
      answer: "School P",
    },
  ],
  formulas: [
    { name: "Amount from a share", tex: r`\text{amount} = \frac{\text{share}\%}{100} \times \text{total}`, note: "Use the total for the same year or group." },
    { name: "Growth", tex: r`\frac{\text{new} - \text{old}}{\text{old}} \times 100\%`, note: "The older figure is always the base." },
    { name: "Average of a row", tex: r`\frac{\text{row total}}{\text{number of entries}}`, note: "Count the columns, not the rows." },
  ],
  shortcuts: [
    {
      name: "Round, then pick",
      how: "If the options are far apart, round the numbers and choose the nearest option.",
      example: r`$\frac{298}{1203}$ is close to $\frac{300}{1200} = 25\%$.`,
      limits: "Don’t round when two options are within about 2% of each other.",
    },
    {
      name: "Cancel zeros early",
      how: "Drop shared zeros and common factors before dividing.",
      example: r`$\frac{360}{1200} = \frac{3}{10} = 30\%$.`,
      limits: "Always safe, as long as you divide top and bottom by the same number.",
    },
  ],
  traps: [
    { mistake: "Subtracting two shares to get growth.", fix: "The shares belong to different totals. Turn both into amounts first." },
    { mistake: "Using the later year as the base.", fix: r`From $50$ to $60$ is $\frac{10}{50} = 20\%$ growth, not $\frac{10}{60}$.` },
    { mistake: "Picking the largest count when asked for the highest rate.", fix: "Divide by the group’s own size before you compare." },
  ],
  questions: [
    q("di-e1", "How many units did the four branches sell in total in February?", ["1,140", "1,160", "1,230", "1,320"], 1,
      [r`Add the Feb column: $300 + 260 + 220 + 380 = 1160$.`],
      r`$300 + 380 = 680$ and $260 + 220 = 480$. Then $680 + 480 = 1160$.`, "Read the labels first", { given: sales, trap: [0, "1,140 is the January total."] }),
    q("di-e2", "By what per cent did sales at North rise from January to February?", ["20%", "60%", "25%", "30%"], 2,
      [r`The rise is $300 - 240 = 60$.`, r`$\frac{60}{240} \times 100\% = 25\%$.`],
      r`$60$ is a quarter of $240$, so 25%.`, "Growth", { given: sales, trap: [0, "20% divides by February’s figure instead of January’s."] }),
    q("di-e3", "What were East’s average monthly sales over the four months?", ["225", "240", "300", "220"], 0,
      [r`Total: $180 + 220 + 260 + 240 = 900$.`, r`$900 \div 4 = 225$.`],
      r`$900 \div 4 = 225$.`, "Average of a row", { given: sales }),
    q("di-e4", "Which branch sold the most units over the four months?", ["North", "South", "East", "West"], 3,
      [r`North: $240 + 300 + 280 + 360 = 1180$. South: $320 + 260 + 340 + 300 = 1220$.`, r`East: $900$. West: $400 + 380 + 350 + 420 = 1550$.`, "West sold the most."],
      "West has the highest figure in every month, so no adding is needed: West.", "Read the labels first", { given: sales }),
    q("di-e5", "What is the ratio of South’s sales to West’s sales in January?", ["5 : 4", "4 : 5", "3 : 4", "13 : 19"], 1,
      [r`South sold 320 and West sold 400.`, "Divide both by 80: the ratio is 4 : 5."],
      r`$\frac{320}{400} = \frac{4}{5}$, so 4 : 5.`, "Cancel zeros early", { given: sales, trap: [0, "5 : 4 is West to South, the wrong way round."] }),

    q("di-m1", "At which campus was the highest percentage of applicants hired?", ["A", "B", "C", "E"], 1,
      [r`A: $\frac{80}{800} = 10\%$. B: $\frac{90}{600} = 15\%$. C: $\frac{120}{1200} = 10\%$.`, r`D: $\frac{60}{500} = 12\%$. E: $\frac{100}{900}$ is about 11%.`, "The highest is campus B."],
      "Only B hired more than one applicant in eight, so it is B.", "Compare fractions, not raw numbers", { given: hiring, trap: [2, "C hired the most people, but from twice as many applicants as B."] }),
    q("di-m2", "Of all the shortlisted candidates, what percentage were hired?", ["11.25%", "25%", "37.5%", "30%"], 3,
      [r`Shortlisted: $320 + 300 + 360 + 250 + 270 = 1500$.`, r`Hired: $80 + 90 + 120 + 60 + 100 = 450$.`, r`$\frac{450}{1500} \times 100\% = 30\%$.`],
      r`$\frac{450}{1500} = \frac{3}{10}$, which is 30%.`, "Compare fractions, not raw numbers", { given: hiring, trap: [0, "11.25% divides by everyone who applied, not by those shortlisted."] }),
    q("di-m3", "How many applicants at campuses D and E together were not shortlisted?", ["880", "520", "630", "1,240"], 0,
      [r`D: $500 - 250 = 250$. E: $900 - 270 = 630$.`, r`$250 + 630 = 880$.`],
      r`$1400 - 520 = 880$.`, "Read the labels first", { given: hiring, trap: [1, "520 is the number who were shortlisted."] }),
    q("di-m4", "Next year campus A expects 25% more applicants and the same percentage hired. How many people will it hire?", ["105", "90", "100", "120"], 2,
      [r`Applicants: $800 \times 1.25 = 1000$.`, r`A hires $\frac{80}{800} = 10\%$ of them: $1000 \times 0.1 = 100$.`],
      r`Same rate, so hires also rise by $25\%$: $80 \times 1.25 = 100$.`, "Amount from a share", { given: hiring, trap: [0, "105 adds 25 people instead of 25 per cent."] }),
    q("di-m5", "Compare the percentage of applicants shortlisted at campus A with that at campus C. What is the ratio?", ["4 : 3", "8 : 9", "3 : 4", "2 : 3"], 0,
      [r`A: $\frac{320}{800} = 40\%$. C: $\frac{360}{1200} = 30\%$.`, r`$40 : 30$ simplifies to 4 : 3.`],
      r`$40\%$ against $30\%$ is 4 : 3.`, "Compare fractions, not raw numbers", { given: hiring, trap: [1, "8 : 9 compares the numbers shortlisted, not the percentages."] }),

    q("di-h1", "By what per cent did revenue from laptops grow from 2023 to 2024?", ["3%", "12%", "40%", "25%"], 2,
      [r`2023: $60 \times 0.25 = 15$ crore. 2024: $75 \times 0.28 = 21$ crore.`, r`$\frac{21 - 15}{15} \times 100\% = 40\%$.`],
      r`$1.25 \times \frac{28}{25} = 1.4$, a rise of 40%.`, "Share is not amount", { given: revenue, trap: [0, "3% subtracts the shares, which belong to different totals."] }),
    q("di-h2", "Which product’s revenue grew by the largest percentage?", ["Phones", "Watches", "Laptops", "Tablets"], 1,
      [r`Phones: $24$ to $27$ crore, up 12.5%. Laptops: $15$ to $21$, up 40%.`, r`Tablets: $60 \times 0.2 = 12$ and $75 \times 0.16 = 12$, no change.`, r`Watches: $60 \times 0.15 = 9$ and $75 \times 0.2 = 15$, up by two thirds. Watches grew the most.`],
      r`Total growth is the same for all, so compare the shares: $\frac{20}{15}$ is the largest ratio, which is Watches.`, "Growth", { given: revenue }),
    q("di-h3", "By how much did revenue from phones change from 2023 to 2024?", ["It rose by ₹3 crore", "It fell by ₹3 crore", "It fell by ₹4 crore", "It rose by ₹15 crore"], 0,
      [r`2023: $60 \times 0.4 = 24$ crore.`, r`2024: $75 \times 0.36 = 27$ crore.`, r`$27 - 24 = 3$. It rose by ₹3 crore.`],
      r`$27 - 24 = 3$ crore more.`, "Share is not amount", { given: revenue, trap: [2, "It fell by ₹4 crore reads the 4-point drop in share as money."] }),
    q("di-h4", "In 2025 total revenue rises by 20% and watches make up 25% of it. By what per cent does revenue from watches grow over 2024?", ["5%", "25%", "20%", "50%"], 3,
      [r`2025 total: $75 \times 1.2 = 90$ crore. Watches: $90 \times 0.25 = 22.5$ crore.`, r`Watches in 2024: $75 \times 0.2 = 15$ crore.`, r`$\frac{22.5 - 15}{15} \times 100\% = 50\%$.`],
      r`$1.2 \times \frac{25}{20} = 1.5$, a rise of 50%.`, "Growth", { given: revenue, trap: [0, "5% only compares the shares, 20% and 25%."] }),
    q("di-h5", "In 2024 the profit was 10% of revenue on phones, 20% on watches, and 15% on laptops and on tablets. What was the overall profit as a percentage of revenue?", ["15%", "14.2%", "13.8%", "14.5%"], 1,
      [r`Work with a revenue of $100$. Phones: $36 \times 0.1 = 3.6$. Watches: $20 \times 0.2 = 4$.`, r`Laptops and tablets: $(28 + 16) \times 0.15 = 6.6$.`, r`$3.6 + 4 + 6.6 = 14.2$, so 14.2%.`],
      r`Start at $15\%$: phones lose $36 \times 0.05 = 1.8$ and watches add $20 \times 0.05 = 1$. $15 - 1.8 + 1 = 14.2$.`, "Amount from a share", { given: revenue, trap: [0, "15% averages the rates and ignores that phones bring in more revenue."] }),
  ],
};
