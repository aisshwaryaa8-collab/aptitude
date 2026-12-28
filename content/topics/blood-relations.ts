import type { Given, Topic } from "@/lib/types";
import { q } from "../q";

const family: Given = {
  lines: ["A, B, C, D, E and F are one family of three generations.", "D and E are a married couple, and D is the husband.", "B is a son of D and E. A is B’s sister and is not married.", "B is married to C. F is their only child, a boy."],
};
const code: Given = {
  lines: ["P + Q means P is the father of Q", "P − Q means P is the wife of Q", "P × Q means P is the brother of Q", "P ÷ Q means P is the daughter of Q"],
};

export const bloodRelations: Topic = {
  slug: "blood-relations",
  summary: "Family puzzles made simple with a small tree and one step at a time.",
  concept: [
    {
      title: "Draw a small tree",
      body: ["Put parents above, children below, and married people side by side. Mark men and women. Add one fact at a time, and the answer is a path on the tree."],
    },
    {
      title: "Read pointing questions backwards",
      body: ["Start from the end of the sentence, nearest to “my”, and replace each phrase with a person. “My father’s father’s only son” is simply “my father”."],
    },
    {
      title: "Keep the direction right",
      body: ["“How is X related to Y?” asks what X is **to** Y. If X is Y’s mother, the answer is mother, not child."],
    },
  ],
  examples: [
    {
      question: "Pointing to a boy, Neha says, “He is the son of my mother’s only daughter.” How is Neha related to the boy?",
      steps: ["“My mother’s only daughter” is Neha herself.", "So the boy is Neha’s son."],
      answer: "Mother",
    },
  ],
  formulas: [
    { name: "Parent’s side", rule: "Parent’s brother is an uncle, parent’s sister is an aunt, and their children are cousins", note: "The same words are used for the mother’s side and the father’s side." },
    { name: "By marriage", rule: "Your husband’s or wife’s parents and siblings are your in-laws", note: "Your child’s wife is your daughter-in-law." },
    { name: "Two steps down", rule: "Your child’s son is a grandson, and your brother’s or sister’s son is a nephew", note: "For girls the words are granddaughter and niece." },
  ],
  shortcuts: [
    {
      name: "Replace with yourself",
      how: "Pretend you are the speaker. Phrases such as “my father’s only son” become “me” if you are male.",
      example: "A man says “my father’s only son”. He means himself.",
      limits: "Only when the word “only” is there. Without it, the person could be a brother.",
    },
    {
      name: "Join the last two",
      how: "In coded relations, find the relation of the first two people, then add one symbol at a time.",
      example: "Wife of the father means mother.",
      limits: "Always works from left to right. Write down who is male or female as you go.",
    },
  ],
  traps: [
    { mistake: "Guessing a person’s gender from the name.", fix: "Use only what the question says. A letter or name alone proves nothing." },
    { mistake: "Answering for the wrong person.", fix: "Say it as a full sentence: “X is the ___ of Y.” Then check who comes first in the question." },
    { mistake: "Forgetting that “only” matters.", fix: "“Only daughter of my mother”, said by a woman, means the speaker." },
  ],
  questions: [
    q("br-e1", "A is B’s brother. C is A’s mother. D is C’s father. How is D related to B?", ["Father", "Uncle", "Grandfather", "Brother"], 2,
      ["A and B are siblings, so C is B’s mother too.", "D is the father of B’s mother, so D is B’s grandfather."], "Mother’s father is a grandfather.", "Draw a small tree"),
    q("br-e2", "P is the mother of Q. Q is the sister of R. R is a boy. How is R related to P?", ["Son", "Brother", "Nephew", "Daughter"], 0,
      ["Q and R are brother and sister, so P is R’s mother too.", "R is a boy, so R is P’s son."], "Same mother and a boy: son.", "Keep the direction right", { trap: [1, "Brother is what R is to Q, not to P."] }),
    q("br-e3", "Pointing to a girl, Ravi says, “She is the daughter of my father’s father’s only son.” How is the girl related to Ravi?", ["Cousin", "Sister", "Niece", "Aunt"], 1,
      ["Ravi’s father’s father has only one son, who is Ravi’s father.", "She is the daughter of Ravi’s father, so she is his sister."], "Only son of my father’s father is my father. His daughter is my sister.", "Read pointing questions backwards", { trap: [0, "Cousin would need the grandfather to have another son."] }),
    q("br-e4", "Y is the brother of X’s mother. How is Y related to X?", ["Father", "Cousin", "Grandfather", "Uncle"], 3,
      ["Y is a brother of X’s parent.", "A parent’s brother is an uncle."], "Mother’s brother is an uncle.", "Parent’s side"),
    q("br-e5", "M is the wife of N. N is the son of K. How is M related to K?", ["Daughter", "Daughter-in-law", "Sister-in-law", "Niece"], 1,
      ["N is K’s child and M is N’s wife.", "A son’s wife is a daughter-in-law."], "Son’s wife is a daughter-in-law.", "By marriage", { trap: [0, "Daughter would mean M is K’s own child, but M joined by marriage."] }),

    q("br-m1", "Pointing to a photograph of a man, Anil says, “I have no brother or sister, but that man’s father is my father’s son.” Whose photograph is it?", ["Anil himself", "Anil’s father", "Anil’s son", "Anil’s nephew"], 2,
      ["Anil has no brother, so “my father’s son” is Anil.", "The man’s father is Anil, so the man is Anil’s son."], "“My father’s son” is me, so his father is me. He is my son.", "Replace with yourself", { trap: [0, "Anil himself would be “my father’s son”, but the man’s father is that person."] }),
    q("br-m2", "Using the code given, how is P related to S in P − Q + R × S?", ["Mother", "Aunt", "Sister", "Grandmother"], 0,
      ["P − Q: P is the wife of Q. Q + R: Q is the father of R.", "R × S: R is the brother of S, so Q is S’s father too.", "P is the wife of S’s father, so P is S’s mother."], "Wife of the father of two brothers or sisters: mother.", "Join the last two", { given: code }),
    q("br-m3", "R has a son, S, who is married to T. U is the daughter of S and T. How is U related to R?", ["Daughter", "Niece", "Granddaughter", "Daughter-in-law"], 2,
      ["S is R’s child and U is S’s child.", "A son’s daughter is a granddaughter."], "Two steps down and a girl: granddaughter.", "Two steps down", { trap: [3, "Daughter-in-law is what T is to R."] }),
    q("br-m4", "Introducing a man, a woman says, “His mother is the only daughter of my mother.” How is the woman related to the man?", ["Aunt", "Sister", "Grandmother", "Mother"], 3,
      ["The only daughter of the woman’s mother is the woman herself.", "So she is the man’s mother."], "“Only daughter of my mother” is me, so I am his mother.", "Replace with yourself", { trap: [0, "Aunt would need the woman’s mother to have two daughters."] }),
    q("br-m5", "E is the sister of F. F is the father of G. H is G’s sister. How is E related to H?", ["Aunt", "Mother", "Cousin", "Niece"], 0,
      ["G and H are brother and sister or two sisters, so F is H’s father too.", "E is the sister of H’s father, so E is H’s aunt."], "Father’s sister is an aunt.", "Parent’s side", { trap: [3, "Niece is what H is to E."] }),

    q("br-h1", "How is C related to D?", ["Daughter", "Daughter-in-law", "Sister-in-law", "Wife"], 1,
      ["B is D’s son, and C is married to B.", "A son’s wife is a daughter-in-law."], "C is one step down from D and joined by marriage: daughter-in-law.", "By marriage", { given: family, trap: [2, "Sister-in-law is what C is to A."] }),
    q("br-h2", "How is A related to F?", ["Mother", "Cousin", "Grandmother", "Aunt"], 3,
      ["B is F’s father, and A is B’s sister.", "A father’s sister is an aunt."], "Father’s sister: aunt.", "Parent’s side", { given: family }),
    q("br-h3", "How many members of the family are female?", ["2", "4", "3", "1"], 2,
      ["D is a husband, B is a son and F is a boy, so three are male.", "E is D’s wife, A is a sister and C is B’s wife.", "That makes 3 females."], "Six people minus three males, D, B and F, leaves 3.", "Draw a small tree", { given: family }),
    q("br-h4", "Using the code given, which one means that M is the uncle of N?", ["M × K + N", "M + K × N", "M − K + N", "M ÷ K + N"], 0,
      ["An uncle can be the brother of the father.", "M × K makes M the brother of K, and K + N makes K the father of N.", "So M × K + N is right. The others make M the father, the mother and the sister of N."], "Look for “brother of the father”: × and then +, which is M × K + N.", "Join the last two", { given: code, trap: [1, "M + K × N makes M the father of K and N."] }),
    q("br-h5", "P is Q’s brother. R is Q’s mother. S is R’s father. T is S’s son. U is T’s daughter. How is U related to P?", ["Niece", "Cousin", "Aunt", "Sister"], 1,
      ["R is P’s mother too, and S is their grandfather.", "T is R’s brother, so T is P’s uncle.", "An uncle’s daughter is a cousin."], "U and P are both grandchildren of S through different parents: cousin.", "Parent’s side", { trap: [0, "Niece is what U is to R."] }),
  ],
};
