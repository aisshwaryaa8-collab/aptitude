import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const permutationsCombinations: Topic = {
  slug: "permutations-combinations",
  summary: "Counting without listing. First decide whether order matters, then multiply the choices.",
  concept: [
    {
      title: "Multiply for and, add for or",
      body: [
        "If one choice is followed by another, multiply the number of ways. If the cases can’t happen together, add them.",
        r`3 shirts and 4 trousers make $3 \times 4 = 12$ outfits.`,
      ],
    },
    {
      title: "Does order matter?",
      body: [
        "**Permutation** means an arrangement: ranks, seats, codes, words. Changing the order gives a new result.",
        "**Combination** means a selection: teams, committees, handshakes. Changing the order changes nothing.",
      ],
    },
    {
      title: "Repeated letters",
      body: [r`Swapping two identical letters gives the same word, so divide by the arrangements of each repeated letter. BOOK has $\frac{24}{2} = 12$ arrangements.`],
    },
  ],
  examples: [
    {
      question: "How many ways can 3 people be chosen from 6, and how many ways can they then be given first, second and third prize?",
      steps: [
        r`Choosing: $\frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$.`,
        r`Each group can take the prizes in $3 \times 2 \times 1 = 6$ orders.`,
        r`With prizes: $20 \times 6 = 120$.`,
      ],
      answer: "20 ways to choose, 120 ways with prizes",
    },
  ],
  formulas: [
    { name: "Arrangements", tex: r`{}^nP_r = \frac{n!}{(n - r)!}`, note: "r items chosen from n and placed in order." },
    { name: "Selections", tex: r`{}^nC_r = \frac{n!}{r!\,(n - r)!}`, note: "r items chosen from n, order ignored." },
    { name: "Arrangements with repeats", tex: r`\frac{n!}{p!\,q!}`, note: "One kind appears p times and another q times." },
    { name: "Round a table", tex: r`(n - 1)!`, note: "Turning everyone round gives the same seating." },
    { name: "Sharing identical items", tex: r`{}^{n-1}C_{k-1}`, note: "n identical items among k people, at least one each." },
  ],
  shortcuts: [
    {
      name: "Tie them together",
      how: "If some people must sit together, treat them as one block. Arrange the blocks, then arrange the people inside.",
      example: r`5 people with 2 always together: $4! = 24$ orders of blocks, times $2$ inside: $24 \times 2 = 48$.`,
      limits: "Only for “together”. For “never together”, place the others first and use the gaps.",
    },
    {
      name: "Use the gaps",
      how: "To keep some people apart, seat the others first. The separated ones go into different gaps.",
      example: r`3 others make 4 gaps. Two people kept apart have $4 \times 3 = 12$ choices.`,
      limits: "Works when no two of the group may be neighbours.",
    },
    {
      name: "Choose the smaller side",
      how: r`$^nC_r$ equals $^nC_{n-r}$. Choosing who goes is the same as choosing who stays.`,
      example: r`8 from 10 is the same as 2 from 10: $\frac{10 \times 9}{2} = 45$.`,
      limits: "For selections only, not arrangements.",
    },
  ],
  traps: [
    { mistake: "Counting a handshake twice.", fix: "A shaking hands with B is the same handshake as B with A, so use combinations." },
    { mistake: "Allowing 0 as the first digit.", fix: "A number can’t start with 0. Count the cases with 0 at the end separately." },
    { mistake: "Counting “at least” by fixing some first.", fix: "Choosing 2 women first and then anyone counts the same team more than once. Add separate cases for 2 women, 3 women and so on." },
  ],
  questions: [
    q("pc-e1", "How many different arrangements can be made from all the letters of the word APPLE?", ["120", "60", "30", "24"], 1,
      [r`There are 5 letters, and P appears twice.`, r`$\frac{120}{2} = 60$.`],
      r`$5! = 120$, halved for the two Ps: $60$.`, "Arrangements with repeats", { trap: [0, "120 treats the two Ps as different letters."] }),
    q("pc-e2", "In how many ways can a team of 3 be chosen from 8 people?", ["336", "24", "56", "512"], 2,
      [r`Order doesn’t matter: $\frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$.`],
      r`$\frac{336}{6} = 56$.`, "Selections", { trap: [0, "336 counts each team 6 times, once for every order."] }),
    q("pc-e3", "In how many ways can 5 people stand in a row?", ["120", "25", "24", "60"], 0,
      [r`The first place has 5 choices, the next 4, and so on.`, r`$5 \times 4 \times 3 \times 2 \times 1 = 120$.`],
      r`$5! = 120$.`, "Arrangements", { trap: [2, "24 is for sitting round a table."] }),
    q("pc-e4", "Each of the 10 people in a room shakes hands once with every other person. How many handshakes are there?", ["90", "100", "55", "45"], 3,
      [r`Each handshake is a choice of 2 people: $\frac{10 \times 9}{2} = 45$.`],
      r`$9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45$.`, "Selections", { trap: [0, "90 counts every handshake twice."] }),
    q("pc-e5", "How many 3-digit numbers can be made from the digits 1, 2, 3, 4 and 5 if no digit is repeated?", ["125", "10", "60", "20"], 2,
      [r`The three places have 5, 4 and 3 choices: $5 \times 4 \times 3 = 60$.`],
      r`$5 \times 4 \times 3 = 60$.`, "Multiply for and, add for or", { trap: [0, "125 allows digits to repeat."] }),

    q("pc-m1", "In how many ways can the letters of LEADER be arranged so that the vowels are always together?", ["144", "72", "360", "24"], 1,
      [r`Treat E, A, E as one block. With L, D and R that makes 4 items: $4! = 24$.`, r`Inside the block, E appears twice: $\frac{6}{2} = 3$ orders.`, r`$24 \times 3 = 72$.`],
      r`$4! \times 3 = 24 \times 3$, which is 72.`, "Tie them together", { trap: [0, "144 forgets that the two Es are the same."] }),
    q("pc-m2", "A committee of 5 is to have exactly 2 women. It is chosen from 6 men and 4 women. In how many ways can this be done?", ["120", "26", "252", "60"], 0,
      [r`Choose the women: $\frac{4 \times 3}{2} = 6$.`, r`Choose the 3 men: $\frac{6 \times 5 \times 4}{6} = 20$.`, r`$6 \times 20 = 120$.`],
      r`$6 \times 20 = 120$.`, "Multiply for and, add for or", { trap: [1, "26 adds the two choices, but both must be made, so multiply."] }),
    q("pc-m3", "Six friends sit round a circular table. In how many ways can they sit if two of them must be next to each other?", ["120", "240", "24", "48"], 3,
      [r`Treat the two as one block, giving 5 items round the table: $4! = 24$.`, r`The two can swap places: $24 \times 2 = 48$.`],
      r`$4! \times 2 = 48$.`, "Round a table", { trap: [1, "240 is the count for a straight row."] }),
    q("pc-m4", "Three different prizes are given to a class of 5 students. A student may win more than one. In how many ways can this happen?", ["60", "243", "125", "10"], 2,
      [r`Each prize can go to any of 5 students.`, r`$5 \times 5 \times 5 = 125$.`],
      r`$5^3 = 125$.`, "Multiply for and, add for or", { trap: [1, "243 is 3 to the power 5, which gives each student a prize to choose."] }),
    q("pc-m5", "How many diagonals does a polygon with 10 sides have?", ["45", "35", "40", "70"], 1,
      [r`Any 2 of the 10 corners make a line: $\frac{10 \times 9}{2} = 45$.`, r`10 of those are sides, so $45 - 10 = 35$.`],
      r`Each corner joins to $10 - 3 = 7$ others, and $\frac{10 \times 7}{2} = 35$.`, "Selections", { trap: [0, "45 includes the 10 sides."] }),

    q("pc-h1", "How many even 3-digit numbers can be made from the digits 0, 1, 2, 3 and 4 without repeating a digit?", ["36", "24", "48", "30"], 3,
      [r`Ending in 0: the first two places have $4 \times 3 = 12$ choices.`, r`Ending in 2 or 4: 2 choices for the end, then 3 for the front (not 0 or the end digit), then 3 for the middle: $2 \times 3 \times 3 = 18$.`, r`$12 + 18 = 30$.`],
      r`Ending in any even digit: $3 \times 4 \times 3 = 36$. Remove those starting with 0: $2 \times 3 = 6$. That leaves $36 - 6 = 30$.`, "Multiply for and, add for or", { trap: [0, "36 includes numbers that start with 0."] }),
    q("pc-h2", "A team of 4 is chosen from 5 men and 4 women. In how many ways can it have at least 2 women?", ["81", "60", "126", "105"], 0,
      [r`Exactly 2 women: $6 \times 10 = 60$.`, r`Exactly 3 women: $4 \times 5 = 20$. All 4 women: $1$.`, r`$60 + 20 + 1 = 81$.`],
      r`All teams minus those with 0 or 1 woman: $126 - 5 - 40 = 81$.`, "Multiply for and, add for or", { trap: [1, "60 counts only teams with exactly 2 women."] }),
    q("pc-h3", "All arrangements of the letters of MOTHER are listed in dictionary order. At what position does MOTHER appear?", ["308", "261", "309", "310"], 2,
      [r`In order the letters are E, H, M, O, R, T. Words starting with E or H: $2 \times 120 = 240$.`, r`After M, second letter E or H: $2 \times 24 = 48$.`, r`After MO, third letter E, H or R: $3 \times 6 = 18$.`, r`After MOT, fourth letter E: $2$. Then E and R are already in order.`, r`$240 + 48 + 18 + 2 = 308$ words come before it, so it is number $308 + 1 = 309$.`],
      r`$2 \times 120 + 2 \times 24 + 3 \times 6 + 1 \times 2 + 1 = 309$.`, "Arrangements", { trap: [0, "308 is how many words come before MOTHER."] }),
    q("pc-h4", "In how many ways can 5 boys and 3 girls stand in a row so that no two girls are next to each other?", ["2,400", "14,400", "7,200", "36,000"], 1,
      [r`Arrange the boys: $5! = 120$.`, r`They leave 6 gaps, counting both ends. The girls take 3 different gaps in order: $6 \times 5 \times 4 = 120$.`, r`$120 \times 120 = 14400$.`],
      r`$5! \times 120 = 14400$.`, "Use the gaps", { trap: [0, "2,400 picks the 3 gaps but forgets to arrange the girls in them."] }),
    q("pc-h5", "In how many ways can 10 identical chocolates be given to 4 children so that each gets at least one?", ["286", "210", "120", "84"], 3,
      [r`Line up the 10 chocolates. There are 9 gaps between them.`, r`Choosing 3 gaps to cut makes 4 non-empty groups: $\frac{9 \times 8 \times 7}{6} = 84$.`],
      r`$\frac{504}{6} = 84$.`, "Sharing identical items", { trap: [0, "286 also counts cases where a child gets none."] }),
  ],
};
