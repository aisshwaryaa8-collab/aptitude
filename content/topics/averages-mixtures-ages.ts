import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const averagesMixturesAges: Topic = {
  slug: "averages-mixtures-ages",
  summary: "Totals behind averages, blending two things at different rates, and age puzzles.",
  concept: [
    {
      title: "Work with totals, not averages",
      body: [
        r`The average is the total divided by the count, so **total = average × count**. When someone joins, leaves or is replaced, follow what happens to the total.`,
      ],
    },
    {
      title: "Mixing pulls towards the larger part",
      body: [
        r`Mixing two things gives a value between them, closer to the one used more. The amounts are in the inverse ratio of the distances from the final value. This is called **alligation**.`,
      ],
    },
    {
      title: "Age gaps never change",
      body: [
        r`Everyone grows older by the same number of years, so the **difference** between two ages stays fixed while their ratio changes.`,
      ],
    },
  ],
  examples: [
    {
      question: "The average weight of 8 people rises by 2.5 kg when a new person replaces one who weighs 65 kg. How heavy is the new person?",
      steps: [
        r`The total rises by $8 \times 2.5 = 20$ kg.`,
        r`The new person is heavier than the one who left by that much: $65 + 20 = 85$ kg.`,
      ],
      answer: "85 kg",
    },
  ],
  formulas: [
    { name: "Average", tex: r`\frac{\text{sum of values}}{\text{number of values}}`, note: "Rearrange it to get the sum." },
    { name: "Combined average", tex: r`\frac{n_1 a_1 + n_2 a_2}{n_1 + n_2}`, note: "For two groups of different sizes." },
    { name: "Alligation", tex: r`\frac{\text{cheaper}}{\text{dearer}} = \frac{d - m}{m - c}`, note: "c, d and m are the cheaper, dearer and mixture values." },
    { name: "Repeated replacement", tex: r`V\left(1 - \frac{x}{V}\right)^n`, note: "Milk left after replacing x of V litres with water n times." },
    { name: "Average speed, equal distances", tex: r`\frac{2ab}{a + b}`, note: "Not the plain average of the two speeds." },
  ],
  shortcuts: [
    {
      name: "Share the change",
      how: "When one value is replaced, the change in the total is the change in the average times the count.",
      example: r`Average of 10 numbers up by 3: the new number is $10 \times 3 = 30$ more than the old one.`,
      limits: "The count must stay the same. If someone joins, use new total minus old total.",
    },
    {
      name: "Middle of an even spread",
      how: "For numbers with equal gaps, the average is the middle one, or halfway between the first and the last.",
      example: r`The average of 11, 13, 15, 17 and 19 is $\frac{11 + 19}{2} = 15$.`,
      limits: "Only when all the gaps are equal.",
    },
    {
      name: "Use the fixed gap in ages",
      how: r`Rewrite both ratios so that their difference is the same number of parts. The change in parts is then the years passed.`,
      example: r`$3 : 1$ now and $2 : 1$ later: write the second as $4 : 2$. Both gaps are 2 parts, and each person gained 1 part.`,
      limits: "Only for the same two people at two different times.",
    },
  ],
  traps: [
    { mistake: "Averaging two averages.", fix: r`10 students at $60$ and 30 at $80$ average $\frac{600 + 2400}{40} = 75$, not 70.` },
    { mistake: "Averaging two speeds for equal distances.", fix: r`Going at $40$ and returning at $60$ km/h averages $\frac{2 \times 40 \times 60}{100} = 48$ km/h, not 50.` },
    { mistake: "Changing only one person’s age.", fix: "If 5 years pass, add 5 to every person in the question." },
  ],
  questions: [
    q("av-e1", "The average of five numbers is 27. If one number is removed, the average becomes 25. Which number was removed?", ["30", "35", "25", "37"], 1,
      [r`Old total: $5 \times 27 = 135$. New total: $4 \times 25 = 100$.`, r`Removed: $135 - 100 = 35$.`],
      r`$27$ plus the $2$ taken from each of the other 4: $27 + 2 \times 4 = 35$.`, "Work with totals, not averages"),
    q("av-e2", "What is the average of the first 9 odd numbers?", ["8", "9", "10", "17"], 1,
      [r`They run from $1$ to $17$ with equal gaps.`, r`The average is $\frac{1 + 17}{2} = 9$.`],
      r`The average of the first $n$ odd numbers is $n$, so here it is 9.`, "Middle of an even spread",
      { trap: [3, "17 is the last of the nine numbers, not the average."] }),
    q("av-e3", "In what ratio must rice at ₹40 per kg be mixed with rice at ₹55 per kg to get a mixture worth ₹45 per kg? Give cheaper to dearer.", ["1 : 2", "2 : 3", "2 : 1", "3 : 2"], 2,
      [r`Distances from the mixture: $55 - 45 = 10$ and $45 - 40 = 5$.`, r`Cheaper to dearer is $10 : 5$, which is 2 : 1.`],
      r`$45$ is nearer to $40$, so more of the cheaper rice: 2 : 1.`, "Alligation",
      { trap: [0, "1 : 2 is upside down. The mixture is nearer the cheaper price, so the cheaper rice must be the larger part."] }),
    q("av-e4", "A father is 4 times as old as his son. In 5 years he will be 3 times as old. How old is the son now?", ["8 years", "12 years", "15 years", "10 years"], 3,
      [r`Let the son be $x$. The father is $4x$.`, r`In 5 years: $4x + 5 = 3(x + 5)$, so $x = 10$. The son is 10 years old.`],
      r`$4x + 5 = 3x + 15$ gives $x = 10$.`, "Age gaps never change",
      { trap: [2, "15 years is the son’s age after 5 years."] }),
    q("av-e5", "The average age of 20 students is 15 years. When the teacher is included, the average becomes 16 years. How old is the teacher?", ["36 years", "35 years", "31 years", "40 years"], 0,
      [r`Total of students: $20 \times 15 = 300$. Total with teacher: $21 \times 16 = 336$.`, r`The teacher is $336 - 300 = 36$ years old.`],
      r`$16$ plus $1$ for each of the 20 students: $16 + 20 = 36$.`, "Work with totals, not averages",
      { trap: [1, "35 years adds 20 to the old average of 15 instead of the new one."] }),

    q("av-m1", "A car goes to a town at 40 km/h and returns by the same road at 60 km/h. What is its average speed?", ["50 km/h", "48 km/h", "52 km/h", "45 km/h"], 1,
      [r`Let each way be 120 km. Times are $120 \div 40 = 3$ hours and $120 \div 60 = 2$ hours.`, r`Average speed: $\frac{240}{5} = 48$ km/h.`],
      r`$\frac{2 \times 40 \times 60}{40 + 60} = 48$, so 48 km/h.`, "Average speed, equal distances",
      { trap: [0, "50 km/h averages the speeds, but the car spends longer at 40."] }),
    q("av-m2", "A batsman scores 98 in his 12th innings and raises his average by 5. What is his average after 12 innings?", ["38", "48", "43", "53"], 2,
      [r`Let the new average be $a$. After 11 innings it was $a - 5$.`, r`$11(a - 5) + 98 = 12a$, so $a = 98 - 55 = 43$.`],
      r`The $98$ gives $5$ to each of the 11 earlier innings: $98 - 5 \times 11 = 43$.`, "Share the change",
      { trap: [0, "38 is the average before this innings."] }),
    q("av-m3", "The ages of A and B are in the ratio 5 : 3. After 6 years the ratio will be 7 : 5. What is A’s present age?", ["9 years", "15 years", "18 years", "21 years"], 1,
      [r`Let the ages be $5x$ and $3x$. Then $5(5x + 6) = 7(3x + 6)$.`, r`$25x + 30 = 21x + 42$, so $x = 3$.`, r`A is $5 \times 3 = 15$ years old.`],
      r`Both ratios have a gap of 2 parts, and each term grew by 2 parts in 6 years. One part is 3 years, so A is $5 \times 3 = 15$.`, "Use the fixed gap in ages",
      { trap: [0, "9 years is B’s present age."] }),
    q("av-m4", "A 60-litre mixture has 20% acid. How much water must be added to bring the acid down to 15%?", ["12 litres", "15 litres", "18 litres", "20 litres"], 3,
      [r`Acid: $60 \times 0.2 = 12$ litres, and it does not change.`, r`That must be $15\%$ of the new volume: $12 \div 0.15 = 80$ litres.`, r`Water added: $80 - 60 = 20$ litres.`],
      r`$60 \times \frac{20}{15} = 80$, so add $80 - 60 = 20$ litres.`, "Mixing pulls towards the larger part"),
    q("av-m5", "Section A has 30 students with an average mark of 62. Section B has 20 students with an average of 72. What is the average of all 50?", ["66", "67", "68", "65"], 0,
      [r`Totals: $30 \times 62 = 1860$ and $20 \times 72 = 1440$.`, r`$\frac{1860 + 1440}{50} = 66$.`],
      r`The gap is $10$ and B is $\frac{2}{5}$ of the students: $62 + 10 \times \frac{2}{5} = 66$.`, "Combined average",
      { trap: [1, "67 is the plain average of 62 and 72. The sections are not the same size."] }),

    q("av-h1", "From a 40-litre cask of milk, 4 litres are drawn and replaced with water. This is done once more. How much milk is left?", ["32 litres", "32.4 litres", "36 litres", "32.8 litres"], 1,
      [r`Each time, $\frac{4}{40} = \frac{1}{10}$ of the milk leaves, so $0.9$ stays.`, r`After two rounds: $40 \times 0.9 \times 0.9 = 32.4$ litres.`],
      r`$40 \times 0.81 = 32.4$ litres.`, "Repeated replacement",
      { trap: [0, "32 litres takes away 4 litres of milk both times, but the second draw contains some water."] }),
    q("av-h2", "The average of 11 results is 50. The average of the first 6 is 49 and of the last 6 is 52. What is the sixth result?", ["56", "50", "54", "52"], 0,
      [r`First six: $6 \times 49 = 294$. Last six: $6 \times 52 = 312$.`, r`Together they count the sixth twice: $294 + 312 = 606$.`, r`All eleven total $11 \times 50 = 550$, so the sixth is $606 - 550 = 56$.`],
      r`$50$ minus $6$ from the first group plus $12$ from the last: $50 - 6 + 12 = 56$.`, "Work with totals, not averages"),
    q("av-h3", "Two vessels hold milk and water in the ratios 3 : 1 and 5 : 3. In what ratio should they be mixed to get milk and water in the ratio 2 : 1?", ["2 : 1", "1 : 1", "1 : 2", "3 : 2"], 2,
      [r`Milk fractions are $\frac{3}{4}$, $\frac{5}{8}$ and a target of $\frac{2}{3}$.`, r`Distances: $\frac{2}{3} - \frac{5}{8} = \frac{1}{24}$ and $\frac{3}{4} - \frac{2}{3} = \frac{1}{12}$.`, r`First to second is $\frac{1}{24} : \frac{1}{12}$, which is 1 : 2.`],
      r`Write them over 24: $18$, $15$ and target $16$. Distances give $1$ and $2$, so 1 : 2.`, "Alligation",
      { trap: [0, "2 : 1 is upside down. The target is nearer the second vessel, so more of that one is needed."] }),
    q("av-h4", "Ten years ago a mother was 5 times as old as her daughter. Ten years from now she will be twice as old. What is the sum of their present ages?", ["50 years", "55 years", "65 years", "60 years"], 3,
      [r`Ten years ago let the daughter be $x$ and the mother $5x$.`, r`Twenty years later: $5x + 20 = 2(x + 20)$, so $3x = 20$.`, r`Present ages add up to $6x + 20$. Since $3x = 20$, $6x = 40$ and the sum is $40 + 20 = 60$ years.`],
      r`The gap is $4x$ then and equals the daughter’s later age, $x + 20$. So $3x = 20$, and the sum now is $40 + 20 = 60$.`, "Age gaps never change"),
    q("av-h5", "The average salary in an office is ₹18,000. The 6 managers average ₹40,000 and the other staff average ₹15,000. How many people work there?", ["44", "50", "52", "56"], 1,
      [r`Managers are $40000 - 18000 = 22000$ above the average. Others are $18000 - 15000 = 3000$ below it.`, r`Others to managers is $22 : 3$, so there are $6 \times \frac{22}{3} = 44$ other staff.`, r`In all: $44 + 6 = 50$ people.`],
      r`Managers are $3$ of every $25$ people, so the total is $6 \times \frac{25}{3} = 50$.`, "Alligation",
      { trap: [0, "44 leaves out the managers."] }),
  ],
};
