import type { Given, Topic } from "@/lib/types";
import { q } from "../q";

const row: Given = {
  passage: ["Five friends P, Q, R, S and T sit in a row, all facing north."],
  lines: ["Q sits in the middle.", "P sits immediately to the left of Q.", "T sits at the right end.", "R does not sit next to Q."],
};
const heights: Given = {
  passage: ["Five people have different heights."],
  lines: ["Anu is taller than Bina but shorter than Chitra.", "Dev is shorter than Bina.", "Esha is taller than Chitra."],
};
const circle: Given = {
  passage: ["Six people A, B, C, D, E and F sit at equal gaps round a circular table, all facing the centre."],
  lines: ["A sits opposite D.", "B sits immediately to the right of A.", "C sits opposite B.", "E sits between A and C."],
};
const floors: Given = {
  passage: ["G, H, I, J, K and L live on different floors of a building. The lowest floor is 1 and the highest is 6."],
  lines: ["G lives on the top floor.", "K lives on floor 3.", "H lives immediately above K.", "Exactly two floors separate J and H.", "I lives somewhere above L."],
};
const rows: Given = {
  passage: ["Eight people sit in two rows of four, facing each other. A, B, C and D sit in row 1 and face south. P, Q, R and S sit in row 2 and face north."],
  lines: ["A faces S.", "B sits at an end of row 1 and faces R.", "Q sits immediately to the left of S.", "C and B do not sit next to each other.", "D sits immediately to the left of A."],
};
const sports: Given = {
  passage: ["V, W, X, Y and Z sit in a row facing north. Each plays a different sport: chess, hockey, cricket, tennis or football."],
  lines: ["Z sits in the middle and plays cricket.", "The chess player sits at the left end.", "V plays hockey and sits next to the chess player.", "Y does not sit next to Z.", "W plays tennis and Y plays football."],
};

export const seatingArrangement: Topic = {
  slug: "seating-arrangement",
  summary: "Rows, circles, floors and rankings. Place the certain clues first and the rest will follow.",
  concept: [
    {
      title: "Fix the certain clues first",
      body: ["Draw empty seats and start with clues that give an exact place, such as “in the middle” or “at the left end”. Then add clues that touch people already placed."],
    },
    {
      title: "Left and right in a row",
      body: ["If everyone faces north, their left and right match yours on the page. If they face south, everything is reversed."],
    },
    {
      title: "Left and right in a circle",
      body: ["Facing the **centre**, a person’s left is clockwise and their right is anticlockwise. Facing outwards, it is the opposite."],
    },
    {
      title: "Try both cases",
      body: ["If a clue allows two places, draw both. One of them usually breaks a later clue."],
    },
  ],
  examples: [
    {
      given: { lines: ["Four people K, L, M and N sit in a row facing north.", "L sits at the left end.", "N sits immediately to the right of K.", "M does not sit at an end."] },
      question: "Who sits at the right end?",
      steps: ["L is in seat 1.", "K and N are side by side, in seats 2 and 3 or in seats 3 and 4.", "If they were in 2 and 3, M would be at the end, which is not allowed. So M is in seat 2, K in 3 and N in 4."],
      answer: "N",
    },
  ],
  formulas: [
    { name: "Position from the other end", tex: String.raw`\text{total} + 1 - \text{position}`, note: "7th from the left in a row of 20 is 14th from the right." },
    { name: "Opposite seats", tex: String.raw`\frac{n}{2} \text{ seats away}`, note: "Only when n, the number of seats, is even." },
    { name: "People between", rule: "Bigger position minus smaller position, minus 1", note: "Between the 3rd and the 9th there are 5 people." },
  ],
  shortcuts: [
    {
      name: "Start where clues meet",
      how: "Look for the person named in the most clues and build round them.",
      example: "If B appears in three clues, place B first.",
      limits: "An exact position, if there is one, is still the best place to start.",
    },
    {
      name: "Use the negative clues last",
      how: "“Does not sit next to” rarely places anyone by itself. Keep it to choose between two cases.",
      example: "Two seats are left for R and S. “R is not next to Q” decides it.",
      limits: "If you are stuck early, a negative clue may still remove a case.",
    },
  ],
  traps: [
    { mistake: "Mixing up left and right when people face south.", fix: "Imagine sitting in the chair. Facing south, your left hand points east." },
    { mistake: "Reading “to the left” as “immediately to the left”.", fix: "Without “immediately”, there may be people in between." },
    { mistake: "Counting the two people themselves in “between”.", fix: "Between means strictly inside. Leave out both ends." },
  ],
  questions: [
    q("sa-e1", "Who sits at the left end?", ["P", "R", "S", "T"], 1,
      ["Q is in seat 3, P in seat 2 and T in seat 5.", "R and S take seats 1 and 4. Seat 4 is next to Q, so R can’t sit there.", "R sits at the left end."], "R must avoid seat 4, so the only other free seat is the left end: R.", "Use the negative clues last", { given: row }),
    q("sa-e2", "Who sits between Q and T?", ["S", "R", "P", "No one"], 0,
      ["Seats 1 to 5 are R, P, Q, S, T.", "Between Q and T is S."], "R can’t be next to Q, so that seat goes to S.", "Fix the certain clues first", { given: row, trap: [1, "R can’t sit there, because that seat is next to Q."] }),
    q("sa-e3", "How many people sit to the right of P?", ["2", "1", "4", "3"], 3,
      ["Seats 1 to 5 are R, P, Q, S, T.", "Q, S and T are to the right of P, so there are 3."], "P is in seat 2 of 5, and 5 minus 2 is 3.", "Left and right in a row", { given: row }),
    q("sa-e4", "Who is the tallest?", ["Chitra", "Anu", "Esha", "Dev"], 2,
      ["The first clue gives Chitra, Anu, Bina from tallest down.", "Dev goes below Bina, and Esha goes above Chitra.", "The tallest is Esha."], "Nobody is said to be taller than Esha.", "Fix the certain clues first", { given: heights, trap: [0, "Chitra is shorter than Esha."] }),
    q("sa-e5", "Who is third from the top in height?", ["Anu", "Bina", "Chitra", "Dev"], 0,
      ["From tallest: Esha, Chitra, Anu, Bina, Dev.", "Third is Anu."], "Two are taller, Esha and Chitra, and two are shorter, so it is Anu.", "Start where clues meet", { given: heights }),

    q("sa-m1", "Who sits immediately to the right of C?", ["F", "D", "E", "A"], 2,
      ["Go clockwise from A. Facing the centre, right is anticlockwise, so B is in the last seat, just before A.", "D is opposite A and C is opposite B. Clockwise, the seats are A, E, C, D, F, B.", "C’s right is anticlockwise, which is E."], "E is between A and C. D is on C’s other side, so check the direction: right is anticlockwise, which is E.", "Left and right in a circle", { given: circle, trap: [1, "D is immediately to the left of C."] }),
    q("sa-m2", "Who sits opposite E?", ["F", "D", "C", "B"], 0,
      ["Clockwise the seats are A, E, C, D, F, B.", "Three seats from E is F."], "A faces D and B faces C. The two left over face each other: E and F.", "Opposite seats", { given: circle }),
    q("sa-m3", "Who sits second to the left of D?", ["C", "E", "F", "B"], 3,
      ["Clockwise the seats are A, E, C, D, F, B.", "Facing the centre, left is clockwise. The first to D’s left is F and the second is B."], "Two steps clockwise from D: F, then B.", "Left and right in a circle", { given: circle, trap: [1, "E is second to the right of D."] }),
    q("sa-m4", "Who lives on floor 2?", ["I", "L", "J", "H"], 1,
      ["G is on 6, K on 3 and H on 4.", "Two floors separate J and H, so J is on 1. Floor 7 doesn’t exist.", "Floors 2 and 5 are left. I is above L, so I is on 5 and L is on 2."], "Only 2 and 5 are free for I and L, and the lower one goes to L.", "Try both cases", { given: floors, trap: [0, "I must be above L, so I takes floor 5."] }),
    q("sa-m5", "How many people live on the floors between J and I?", ["3", "2", "4", "1"], 0,
      ["J is on floor 1 and I is on floor 5.", String.raw`$5 - 1 - 1 = 3$, so there are 3 people between them.`], "L, K and H live in between, so 3.", "People between", { given: floors, trap: [2, "4 is the gap between the floor numbers, which counts one end."] }),

    q("sa-h1", "Who faces P?", ["C", "A", "D", "B"], 2,
      ["Number the seats from west to east. Row 1 faces south, so a person’s left is towards the east.", "Q is just west of S, and S faces A, so Q faces the person just west of A. D sits just east of A.", "B is at an end facing R, and C is not next to B. Row 1 is C, A, D, B and row 2 is Q, S, P, R.", "P is in seat 3, facing D."], "S faces A and R faces B. Q is west of S and D is east of A, so P is left facing D.", "Left and right in a row", { given: rows, trap: [0, "C faces Q. This happens if you forget that row 1’s left and right are reversed."] }),
    q("sa-h2", "Who sits at the two ends of row 2?", ["P and R", "Q and R", "Q and P", "S and R"], 1,
      ["Row 1 from west to east is C, A, D, B.", "Row 2 from west to east is Q, S, P, R.", "The ends are Q and R."], "R faces B at one end. The other end faces C, and that is Q: Q and R.", "Fix the certain clues first", { given: rows }),
    q("sa-h3", "How many people sit between C and B?", ["1", "0", "3", "2"], 3,
      ["Row 1 from west to east is C, A, D, B.", "A and D are between them, so 2."], "They sit at the two ends of a row of four, so 2.", "People between", { given: rows }),
    q("sa-h4", "Who plays chess?", ["X", "V", "Y", "W"], 0,
      ["Z is in seat 3. The chess player is in seat 1, and V is in seat 2.", "Y is not next to Z, so Y is in seat 1 or 5. Y plays football, so Y is not in seat 1.", "W plays tennis, so W is in seat 4, and seat 1 goes to X. X plays chess."], "V, W, Y and Z all have other sports, so chess is left for X.", "Try both cases", { given: sports }),
    q("sa-h5", "Which sport is played by the person sitting between Z and Y?", ["Chess", "Hockey", "Football", "Tennis"], 3,
      ["The seats are X, V, Z, W, Y.", "W sits between Z and Y, and W plays tennis."], "Y is at the right end, so W is in between: tennis.", "Fix the certain clues first", { given: sports, trap: [1, "Hockey is played by V, who sits on the other side of Z."] }),
  ],
};
