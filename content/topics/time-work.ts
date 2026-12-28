import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const timeWork: Topic = {
  slug: "time-work",
  summary: "People and pipes working together. Add rates, never days.",
  concept: [
    {
      title: "Turn days into a daily rate",
      body: [
        r`Someone who finishes a job in 12 days does $\frac{1}{12}$ of it each day. Rates can be added, but days can’t.`,
        r`A cleaner way is to pick a total amount of work, such as the LCM of the days, so each rate is a whole number of units.`,
      ],
    },
    {
      title: "Pipes are workers",
      body: ["A pipe that fills adds to the rate. A pipe or leak that empties takes away from it. Everything else is the same."],
    },
    {
      title: "More workers, fewer days",
      body: [r`For the same job, **workers × days** stays fixed. If the job needs 60 worker-days, 10 workers take $60 \div 10 = 6$ days.`],
    },
  ],
  examples: [
    {
      question: "A can finish a job in 10 days and B in 15 days. How long do they take together?",
      steps: [
        r`Let the job be 30 units, the LCM of 10 and 15.`,
        r`A does $30 \div 10 = 3$ units a day and B does $30 \div 15 = 2$.`,
        r`Together they do 5 units a day, so $30 \div 5 = 6$ days.`,
      ],
      answer: "6 days",
    },
  ],
  formulas: [
    { name: "Two working together", tex: r`\frac{ab}{a + b}`, note: "a and b are the days each needs alone." },
    { name: "Finding the other worker", tex: r`\frac{at}{a - t}`, note: "One takes a days alone, both take t days together." },
    { name: "Men and days", tex: r`M_1 D_1 = M_2 D_2`, note: "For the same amount of work at the same pace." },
    { name: "Fill and leak", tex: r`\frac{1}{\text{fill}} - \frac{1}{\text{empty}}`, note: "Net part of the tank filled in one hour." },
  ],
  shortcuts: [
    {
      name: "LCM units",
      how: "Let the job be the LCM of the given days. Each rate becomes a whole number and the fractions disappear.",
      example: r`For 12 and 18 days take 36 units: the rates are 3 and 2, and together $36 \div 5 = 7.2$ days.`,
      limits: "Always works. It saves the most time with three or more workers.",
    },
    {
      name: "Efficiency is the inverse of time",
      how: "If A is twice as fast as B, A takes half the time. Turn a time ratio upside down to get the efficiency ratio.",
      example: r`Times in the ratio $2 : 3$ mean efficiencies in the ratio $3 : 2$, and wages are shared as $3 : 2$.`,
      limits: "Only when both do the same job.",
    },
  ],
  traps: [
    { mistake: "Averaging the two times.", fix: "Together must be faster than the faster worker alone. If your answer is longer than either time, it is wrong." },
    { mistake: "Forgetting work already done.", fix: "When someone leaves or joins, first find how much of the job is left, then restart with the new rate." },
    { mistake: "Sharing wages by days needed.", fix: "Pay follows work done. The person who needs fewer days earns more." },
  ],
  questions: [
    q("tw-e1", "A can do a job in 12 days and B can do it in 6 days. How many days do they take together?", ["9 days", "4 days", "3 days", "18 days"], 1,
      [r`Let the job be 12 units. A does 1 a day and B does 2.`, r`Together: $12 \div 3 = 4$ days.`],
      r`$\frac{12 \times 6}{12 + 6} = 4$ days.`, "Two working together", { trap: [0, "9 days is the average, but two people can’t be slower than B alone."] }),
    q("tw-e2", "15 workers finish a wall in 20 days. How many days would 25 workers take?", ["10 days", "15 days", "12 days", "16 days"], 2,
      [r`The wall needs $15 \times 20 = 300$ worker-days.`, r`25 workers take $300 \div 25 = 12$ days.`],
      r`Workers go up by $\frac{5}{3}$, so days fall to $20 \times \frac{3}{5} = 12$.`, "Men and days"),
    q("tw-e3", "A alone takes 10 days for a job. A and B together take 6 days. How long would B take alone?", ["15 days", "16 days", "12 days", "4 days"], 0,
      [r`Let the job be 30 units. A does 3 a day and both do $30 \div 6 = 5$.`, r`B does $5 - 3 = 2$ a day and needs $30 \div 2 = 15$ days.`],
      r`$\frac{10 \times 6}{10 - 6} = 15$ days.`, "Finding the other worker", { trap: [3, "4 days subtracts the days. Only rates can be subtracted."] }),
    q("tw-e4", "A pipe fills a tank in 8 hours. A leak can empty the full tank in 24 hours. With both open, how long does the empty tank take to fill?", ["16 hours", "6 hours", "10 hours", "12 hours"], 3,
      [r`Net rate: $\frac{1}{8} - \frac{1}{24} = \frac{1}{12}$ of the tank each hour.`, r`It fills in 12 hours.`],
      r`With 24 units: $3 - 1 = 2$ an hour, and $24 \div 2 = 12$ hours.`, "Pipes are workers", { trap: [1, "6 hours adds the leak as if it were helping."] }),
    q("tw-e5", "A works twice as fast as B. Together they finish a job in 8 days. How long would A take alone?", ["24 days", "12 days", "16 days", "10 days"], 1,
      [r`Let B do 1 unit a day. A does 2, so together they do 3.`, r`The job is $3 \times 8 = 24$ units, and A needs $24 \div 2 = 12$ days.`],
      r`A does $\frac{2}{3}$ of the work, so alone A needs $8 \times \frac{3}{2} = 12$ days.`, "Efficiency is the inverse of time", { trap: [0, "24 days is how long B would take."] }),

    q("tw-m1", "A can finish a job in 20 days and B in 30 days. They work together for 6 days and then A leaves. How many more days does B need?", ["15 days", "18 days", "12 days", "24 days"], 0,
      [r`Let the job be 60 units. A does 3 a day and B does 2.`, r`In 6 days they do $6 \times 5 = 30$ units, so 30 are left.`, r`B needs $30 \div 2 = 15$ days.`],
      r`6 days together is half the job (they need 12). Half of B’s 30 days is $30 \div 2 = 15$.`, "LCM units", { trap: [3, "24 days takes 6 off B’s 30 days and ignores A’s share."] }),
    q("tw-m2", "A and B finish a job in 12 days, B and C in 15 days, and C and A in 20 days. How long do all three take together?", ["5 days", "8 days", "12 days", "10 days"], 3,
      [r`Let the job be 60 units. The pairs do 5, 4 and 3 a day.`, r`Adding them counts everyone twice: $5 + 4 + 3 = 12$, so all three do 6 a day.`, r`$60 \div 6 = 10$ days.`],
      r`$\frac{2 \times 60}{12} = 10$ days.`, "LCM units", { trap: [0, "5 days forgets that each person was counted twice."] }),
    q("tw-m3", "Pipes A and B fill a tank in 10 and 15 hours. Pipe C empties it in 12 hours. If all three are open, how long does the empty tank take to fill?", ["6 hours", "10 hours", "12 hours", "15 hours"], 2,
      [r`Let the tank hold 60 units. A adds 6, B adds 4 and C removes 5 each hour.`, r`Net: $6 + 4 - 5 = 5$ an hour, so $60 \div 5 = 12$ hours.`],
      r`A and B alone need 6 hours, a rate of 10. Take away 5 and the rate halves, so the time doubles: $6 \times 2 = 12$ hours.`, "Pipes are workers", { trap: [0, "6 hours leaves out the emptying pipe."] }),
    q("tw-m4", "A can do a job in 10 days and B in 15 days. They do it together for ₹4,500. What is A’s fair share?", ["₹1,800", "₹2,700", "₹2,250", "₹3,000"], 1,
      [r`Efficiencies are in the ratio $15 : 10$, which is $3 : 2$.`, r`A gets $4500 \times \frac{3}{5} = 2700$, or ₹2,700.`],
      r`$4500 \div 5 = 900$ a part, and A has 3 parts: $900 \times 3 = 2700$.`, "Efficiency is the inverse of time", { trap: [0, "₹1,800 is B’s share. The faster worker earns more."] }),
    q("tw-m5", "6 men or 10 women can finish a job in 15 days. How long would 3 men and 10 women take?", ["7.5 days", "12 days", "10 days", "9 days"], 2,
      [r`6 men equal 10 women, so 3 men equal 5 women.`, r`The group equals $5 + 10 = 15$ women.`, r`The job is $10 \times 15 = 150$ woman-days, so $150 \div 15 = 10$ days.`],
      r`The group is $1.5$ times the original team, so $15 \div 1.5 = 10$ days.`, "More workers, fewer days"),

    q("tw-h1", "A can do a job in 9 days and B in 12 days. They work on alternate days, with A starting. When is the job finished?", [r`$10\tfrac{1}{4}$ days`, r`$10\tfrac{1}{2}$ days`, "11 days", r`$10\tfrac{3}{4}$ days`], 0,
      [r`Let the job be 36 units. A does 4 a day and B does 3.`, r`Every 2 days they do 7 units, so in 10 days they do $5 \times 7 = 35$.`, r`One unit is left for A, who needs $\frac{1}{4}$ of a day. Total: $10\tfrac{1}{4}$ days.`],
      r`$36$ is $5 \times 7$ plus $1$: ten days and then $\frac{1}{4}$ of A’s day, so $10\tfrac{1}{4}$ days.`, "LCM units"),
    q("tw-h2", "12 workers can finish a job in 20 days. After 8 days, 6 more workers join. How many more days does the job take?", ["6 days", "9 days", "12 days", "8 days"], 3,
      [r`The job is $12 \times 20 = 240$ worker-days. After 8 days, $12 \times 8 = 96$ are done.`, r`Left: $240 - 96 = 144$.`, r`With 18 workers: $144 \div 18 = 8$ days.`],
      r`12 workers would need 12 more days. With $1.5$ times the workers: $12 \div 1.5 = 8$ days.`, "Men and days", { trap: [2, "12 days is the time left if nobody joined."] }),
    q("tw-h3", "Two pipes can fill a tank in 20 and 30 minutes. Both are opened together. After how many minutes should the first pipe be closed so that the tank fills in exactly 18 minutes?", ["6 minutes", "8 minutes", "10 minutes", "12 minutes"], 1,
      [r`The second pipe runs for all 18 minutes and fills $\frac{18}{30} = \frac{3}{5}$ of the tank.`, r`The first pipe must fill the other $\frac{2}{5}$.`, r`That takes $20 \times \frac{2}{5} = 8$ minutes.`],
      r`With 60 units: the second gives $18 \times 2 = 36$, leaving $24$ for the first at 3 a minute, so $24 \div 3 = 8$ minutes.`, "Pipes are workers"),
    q("tw-h4", "A leak can empty a full tank in 10 hours. With a tap adding 4 litres a minute, the full tank empties in 15 hours. How much does the tank hold?", ["3,600 litres", "4,800 litres", "7,200 litres", "2,400 litres"], 2,
      [r`The tap’s rate is $\frac{1}{10} - \frac{1}{15} = \frac{1}{30}$ of the tank an hour.`, r`The tap adds $4 \times 60 = 240$ litres an hour.`, r`The tank holds $240 \times 30 = 7200$ litres.`],
      r`The tap alone would fill it in 30 hours: $30 \times 240 = 7200$ litres.`, "Fill and leak"),
    q("tw-h5", "4 men and 6 boys finish a job in 8 days. 3 men and 7 boys finish it in 10 days. How long would 10 boys take?", ["40 days", "35 days", "50 days", "30 days"], 0,
      [r`Work is equal: $8(4m + 6b) = 10(3m + 7b)$, so $32m + 48b = 30m + 70b$.`, r`$2m = 22b$, so one man does the work of 11 boys.`, r`4 men and 6 boys equal $4 \times 11 + 6 = 50$ boys for 8 days: $50 \times 8 = 400$ boy-days.`, r`10 boys need $400 \div 10 = 40$ days.`],
      r`One man equals 11 boys. $\frac{50 \times 8}{10} = 40$ days.`, "More workers, fewer days"),
  ],
};
