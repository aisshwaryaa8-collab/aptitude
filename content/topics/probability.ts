import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;
const f = (a: number, b: number) => `$\\frac{${a}}{${b}}$`;

export const probability: Topic = {
  slug: "probability",
  summary: "Favourable outcomes over all equally likely outcomes, plus the rules for combining events.",
  concept: [
    {
      title: "Count equally likely outcomes",
      body: [
        r`Probability is the number of outcomes you want divided by the number of all outcomes, when all are **equally likely**. It always lies between 0 and 1.`,
        r`Two dice give $6 \times 6 = 36$ equally likely results. The totals 2 to 12 are not equally likely.`,
      ],
    },
    {
      title: "And means multiply",
      body: [r`For two events that must both happen, multiply. If the first changes the second, such as drawing without putting back, use the **changed** numbers for the second.`],
    },
    {
      title: "Or means add, minus the overlap",
      body: [r`For “A or B”, add the two and take away the cases counted twice. King or heart: $4 + 13 - 1 = 16$ cards.`],
    },
    {
      title: "Working backwards",
      body: ["If you know the result and want the source, count only the ways that lead to that result, and see what share came from each source."],
    },
  ],
  examples: [
    {
      question: "Two dice are rolled. What is the probability that at least one shows a 6?",
      steps: [
        r`It is easier to find the chance of no 6 at all: $\frac{5}{6} \times \frac{5}{6} = \frac{25}{36}$.`,
        r`At least one 6: $1 - \frac{25}{36} = \frac{11}{36}$.`,
      ],
      answer: f(11, 36),
    },
  ],
  formulas: [
    { name: "Probability", tex: r`P(E) = \frac{\text{favourable outcomes}}{\text{all outcomes}}`, note: "All outcomes must be equally likely." },
    { name: "Not happening", tex: r`P(\text{not } E) = 1 - P(E)`, note: "The best route for “at least one”." },
    { name: "Either of two events", tex: r`P(A \cup B) = P(A) + P(B) - P(A \cap B)`, note: "The last part is 0 if both can’t happen together." },
    { name: "Independent events", tex: r`P(A \cap B) = P(A) \times P(B)`, note: "Only when one does not affect the other." },
  ],
  shortcuts: [
    {
      name: "At least one",
      how: "Work out the chance of none, then subtract from 1.",
      example: r`At least one head in 3 coins: $1 - \frac{1}{8} = \frac{7}{8}$.`,
      limits: "For “at least two” you must subtract the chance of none and of exactly one.",
    },
    {
      name: "Two-dice totals",
      how: r`The number of ways to roll a total rises from 1 way for 2 up to 6 ways for 7, then falls back to 1 way for 12.`,
      example: r`A total of 9 has $13 - 9 = 4$ ways, so the chance is $\frac{4}{36} = \frac{1}{9}$.`,
      limits: "Two dice only. For totals up to 7 the count is the total minus 1. Above 7 it is 13 minus the total.",
    },
  ],
  traps: [
    { mistake: "Putting the first ball back when the question doesn’t.", fix: "Without replacement, both the favourable count and the total go down for the second draw." },
    { mistake: "Counting overlap twice.", fix: "The king of hearts is both a king and a heart. Take it away once." },
    { mistake: "Treating (2, 5) and (5, 2) as one result.", fix: "Two dice are separate, so these are two different outcomes." },
  ],
  questions: [
    q("pr-e1", "Two coins are tossed. What is the probability of at least one head?", [f(1, 2), f(1, 4), f(3, 4), f(2, 3)], 2,
      [r`The outcomes are HH, HT, TH and TT.`, r`Three of the four have a head: $\frac{3}{4}$.`],
      r`$1 - \frac{1}{4} = \frac{3}{4}$.`, "At least one", { trap: [3, r`$\frac{2}{3}$ treats HT and TH as one outcome.`] }),
    q("pr-e2", "Two dice are rolled. What is the probability that the total is 8?", [f(5, 36), f(1, 6), f(1, 9), f(1, 11)], 0,
      [r`Ways to make 8: (2,6), (3,5), (4,4), (5,3) and (6,2), which is 5.`, r`Out of 36 outcomes: $\frac{5}{36}$.`],
      r`Totals above 7 have $13 - 8 = 5$ ways: $\frac{5}{36}$.`, "Two-dice totals", { trap: [3, r`$\frac{1}{11}$ treats the 11 possible totals as equally likely.`] }),
    q("pr-e3", "One card is drawn from a pack of 52. What is the probability that it is a king or a heart?", [f(17, 52), f(4, 13), f(1, 4), f(1, 52)], 1,
      [r`There are 4 kings and 13 hearts, and the king of hearts is in both.`, r`$4 + 13 - 1 = 16$ cards.`, r`$\frac{16}{52} = \frac{4}{13}$.`],
      r`13 hearts plus 3 other kings is 16: $\frac{16}{52} = \frac{4}{13}$.`, "Either of two events", { trap: [0, r`$\frac{17}{52}$ counts the king of hearts twice.`] }),
    q("pr-e4", "A bag has 4 red and 6 blue balls. One is drawn at random. What is the probability that it is blue?", [f(2, 3), f(2, 5), f(1, 6), f(3, 5)], 3,
      [r`There are $4 + 6 = 10$ balls and 6 are blue.`, r`$\frac{6}{10} = \frac{3}{5}$.`],
      r`$\frac{6}{10} = \frac{3}{5}$.`, "Probability", { trap: [0, r`$\frac{2}{3}$ compares red with blue instead of blue with the total.`] }),
    q("pr-e5", "A whole number from 1 to 20 is picked at random. What is the probability that it is a multiple of 3 or 5?", [f(1, 2), f(9, 20), f(2, 5), f(11, 20)], 1,
      [r`Multiples of 3: 6 numbers. Multiples of 5: 4 numbers. 15 is in both.`, r`$6 + 4 - 1 = 9$, so the probability is $\frac{9}{20}$.`],
      r`3, 5, 6, 9, 10, 12, 15, 18, 20 is 9 numbers: $\frac{9}{20}$.`, "Or means add, minus the overlap", { trap: [0, r`$\frac{1}{2}$ counts 15 twice.`] }),

    q("pr-m1", "A bag has 5 red and 3 green balls. Two are drawn one after the other without replacement. What is the probability that both are red?", [f(5, 14), f(25, 64), f(5, 8), f(3, 28)], 0,
      [r`First red: $\frac{5}{8}$. Then 4 red are left among 7: $\frac{4}{7}$.`, r`$\frac{5}{8} \times \frac{4}{7} = \frac{5}{14}$.`],
      r`$\frac{20}{56} = \frac{5}{14}$.`, "And means multiply", { trap: [1, r`$\frac{25}{64}$ puts the first ball back.`] }),
    q("pr-m2", r`Three students can solve a problem with probabilities $\frac{1}{2}$, $\frac{1}{3}$ and $\frac{1}{4}$, each working alone. What is the probability that the problem is solved?`, [f(1, 24), f(1, 4), f(13, 24), f(3, 4)], 3,
      [r`It stays unsolved only if all three fail: $\frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} = \frac{1}{4}$.`, r`Solved: $1 - \frac{1}{4} = \frac{3}{4}$.`],
      r`The failures cancel to $\frac{1}{4}$, so the answer is $\frac{3}{4}$.`, "At least one", { trap: [0, r`$\frac{1}{24}$ is the chance that all three solve it.`] }),
    q("pr-m3", "What is the probability that a leap year chosen at random has 53 Sundays? Take every starting day as equally likely.", [f(1, 7), f(53, 366), f(2, 7), f(1, 366)], 2,
      [r`$366 = 52 \times 7 + 2$, so there are 52 full weeks and 2 extra days in a row.`, r`One of the two is a Sunday in 2 of the 7 possible pairs: Saturday and Sunday, or Sunday and Monday.`, r`The probability is $\frac{2}{7}$.`],
      r`2 extra days out of 7: $\frac{2}{7}$.`, "Count equally likely outcomes", { trap: [0, r`$\frac{1}{7}$ is for an ordinary year, which has only 1 extra day.`] }),
    q("pr-m4", "Two dice are rolled. What is the probability that the product of the numbers is even?", [f(1, 2), f(3, 4), f(1, 4), f(2, 3)], 1,
      [r`The product is odd only when both numbers are odd: $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.`, r`Even: $1 - \frac{1}{4} = \frac{3}{4}$.`],
      r`$1 - \frac{1}{4} = \frac{3}{4}$.`, "Not happening", { trap: [0, r`$\frac{1}{2}$ assumes odd and even products are equally likely.`] }),
    q("pr-m5", "A box has 4 red and 6 blue pens. Two are taken at random without replacement. What is the probability that at least one is red?", [f(2, 3), f(1, 3), f(16, 25), f(8, 15)], 0,
      [r`Neither is red: $\frac{6}{10} \times \frac{5}{9} = \frac{1}{3}$.`, r`At least one red: $1 - \frac{1}{3} = \frac{2}{3}$.`],
      r`$1 - \frac{30}{90} = \frac{2}{3}$.`, "At least one", { trap: [3, r`$\frac{8}{15}$ is the chance of exactly one red pen.`] }),

    q("pr-h1", "Box 1 has 3 red and 2 blue balls. Box 2 has 1 red and 4 blue balls. A box is chosen at random and a ball drawn from it is red. What is the probability that it came from box 1?", [f(1, 2), f(3, 5), f(3, 10), f(3, 4)], 3,
      [r`Red from box 1: $\frac{1}{2} \times \frac{3}{5} = \frac{3}{10}$.`, r`Red from box 2: $\frac{1}{2} \times \frac{1}{5} = \frac{1}{10}$.`, r`Share from box 1: $\frac{3}{10} \div \frac{4}{10} = \frac{3}{4}$.`],
      r`Both boxes hold 5 balls and are equally likely, so compare red balls: 3 of the 4 are in box 1, which is $\frac{3}{4}$.`, "Working backwards", { trap: [1, r`$\frac{3}{5}$ is the chance of red once box 1 is chosen, which is the opposite question.`] }),
    q("pr-h2", "A tells the truth 75% of the time and B 80% of the time. In what percentage of cases are they likely to contradict each other about the same yes-or-no fact?", ["35%", "40%", "5%", "65%"], 0,
      [r`They disagree when exactly one tells the truth.`, r`A true and B false: $0.75 \times 0.2 = 0.15$. A false and B true: $0.25 \times 0.8 = 0.2$.`, r`$0.15 + 0.2 = 0.35$, which is 35%.`],
      r`$0.75 \times 0.2 + 0.25 \times 0.8 = 0.35$, or 35%.`, "And means multiply", { trap: [3, "65% is how often they agree."] }),
    q("pr-h3", "Three dice are rolled. What is the probability that the total is 10?", [f(1, 9), f(5, 36), f(1, 8), f(1, 6)], 2,
      [r`Sort by the numbers used. All different: 1,3,6 and 1,4,5 and 2,3,5, each in 6 orders: $3 \times 6 = 18$.`, r`Two the same: 2,2,6 and 2,4,4 and 3,3,4, each in 3 orders: $3 \times 3 = 9$.`, r`$18 + 9 = 27$ ways out of $6^3 = 216$: $\frac{27}{216} = \frac{1}{8}$.`],
      r`27 of the 216 outcomes: $\frac{27}{216} = \frac{1}{8}$.`, "Count equally likely outcomes"),
    q("pr-h4", "Four letters are put at random into four addressed envelopes, one in each. What is the probability that no letter is in its right envelope?", [f(1, 4), f(3, 8), f(1, 24), f(5, 8)], 1,
      [r`There are $4 \times 3 \times 2 \times 1 = 24$ ways to place the letters.`, r`Letter 1 has 3 wrong envelopes. For each, the other letters can all be wrong in 3 ways: $3 \times 3 = 9$.`, r`$\frac{9}{24} = \frac{3}{8}$.`],
      r`The all-wrong counts for 2, 3 and 4 letters are 1, 2 and 9. So $\frac{9}{24} = \frac{3}{8}$.`, "Count equally likely outcomes", { trap: [3, r`$\frac{5}{8}$ is the chance that at least one letter is right.`] }),
    q("pr-h5", "A committee of 3 is chosen at random from 5 men and 4 women. What is the probability that women are in the majority?", [f(5, 14), f(1, 21), f(25, 42), f(17, 42)], 3,
      [r`All committees: $\frac{9 \times 8 \times 7}{6} = 84$.`, r`2 women and 1 man: $6 \times 5 = 30$. 3 women: $4$.`, r`$\frac{34}{84} = \frac{17}{42}$.`],
      r`$\frac{30 + 4}{84} = \frac{17}{42}$.`, "Probability", { trap: [0, r`$\frac{5}{14}$ leaves out the all-women committees.`] }),
  ],
};
