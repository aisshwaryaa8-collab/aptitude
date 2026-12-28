import type { Topic } from "@/lib/types";
import { q } from "../q";

export const codingDecoding: Topic = {
  slug: "coding-decoding",
  summary: "Working out how a word was turned into a code, then using the same steps on another word.",
  concept: [
    {
      title: "Compare letter by letter",
      body: [
        "Write the word above its code and note the shift for each letter. A = 1 to Z = 26 makes shifts easy to see.",
        "The shift can be the same for all letters, grow along the word, or be different for vowels and consonants.",
      ],
    },
    {
      title: "Opposite letters",
      body: ["A pairs with Z, B with Y and C with X. The positions of a pair always add up to 27."],
    },
    {
      title: "Reversed words",
      body: ["If the code’s letters look like the word backwards, reverse first and then look for a shift."],
    },
    {
      title: "Coded sentences",
      body: ["When sentences are coded word for word in any order, find a word shared by two sentences. The code they share must stand for it."],
    },
  ],
  examples: [
    {
      question: "If BIRD is written as CJSE, how is FISH written?",
      steps: ["B to C, I to J, R to S and D to E are all one step forward.", "F, I, S and H become G, J, T and I."],
      answer: "GJTI",
    },
  ],
  formulas: [
    { name: "Letter positions", rule: "E = 5, J = 10, O = 15, T = 20, Y = 25", note: "Count from the nearest of these instead of from A." },
    { name: "Opposite letter", tex: String.raw`27 - \text{position}`, note: "M is 13, so its opposite is 14, which is N." },
    { name: "Past the end", rule: "After Z, start again from A", note: "Y moved 3 steps forward is B." },
  ],
  shortcuts: [
    {
      name: "Test the ends",
      how: "Work out only the first and last letters of the answer, then cross out options that don’t match.",
      example: "Shift by one: the code for HOUSE starts with I and ends with F.",
      limits: "Finish the middle letters if two options share the same ends.",
    },
    {
      name: "Check the total",
      how: "If a word becomes one number, add its letter positions first. Then look for what turns that total into the code.",
      example: "CAB adds up to 6. A code of 18 would mean the total times 3, the number of letters.",
      limits: "Test the rule on every example given, because one example can fit several rules.",
    },
  ],
  traps: [
    { mistake: "Assuming the shift is the same for every letter.", fix: "Check at least three letters. A growing shift looks like a fixed one at first." },
    { mistake: "Shifting the wrong way when decoding.", fix: "If coding moves letters forward, decoding moves them back." },
    { mistake: "Answering with the real colour in “is called” questions.", fix: "Find the true answer first, then give the name it is called by." },
  ],
  questions: [
    q("cd-e1", "If CAT is written as DBU, how is DOG written?", ["EPG", "EPH", "CNF", "FQI"], 1,
      ["Each letter moves one step forward: C to D, A to B, T to U.", "D, O, G become E, P, H, so the code is EPH."], "One step forward on each letter gives EPH.", "Compare letter by letter", { trap: [2, "CNF moves the letters back instead of forward."] }),
    q("cd-e2", "If A = 1, B = 2 and so on up to Z = 26, what do the letters of FACE add up to?", ["14", "16", "15", "18"], 2,
      ["F = 6, A = 1, C = 3 and E = 5.", String.raw`$6 + 1 + 3 + 5 = 15$.`], String.raw`$6 + 1 + 3 + 5 = 15$.`, "Letter positions"),
    q("cd-e3", "If PLANT is written as TNALP, how is GRAPE written?", ["EPARG", "EPRAG", "GEPAR", "HSBQF"], 0,
      ["TNALP is PLANT backwards.", "GRAPE backwards is EPARG."], "Read GRAPE from the end: EPARG.", "Reversed words"),
    q("cd-e4", "In a code, A is written as Z, B as Y, C as X and so on. How is BOLD written?", ["YLPW", "ALOW", "YLOX", "YLOW"], 3,
      ["Each letter becomes its opposite, and positions add up to 27.", "B (2) to Y (25), O (15) to L (12), L (12) to O (15), D (4) to W (23).", "The code is YLOW."], "O and L are opposites, so the middle just swaps: YLOW.", "Opposite letters"),
    q("cd-e5", "If ROSE is coded as 6821 and CHAIR as 73456, what is the code for SEARCH?", ["241673", "214673", "214763", "216473"], 1,
      ["From ROSE: R = 6, O = 8, S = 2, E = 1.", "From CHAIR: C = 7, H = 3, A = 4, I = 5, R = 6.", "S, E, A, R, C, H gives 214673."], "SE is 21 and CH is 73, which leaves A = 4 and R = 6: 214673.", "Compare letter by letter"),

    q("cd-m1", "If MANGO is written as NCQKT, how is LEMON written?", ["MFNPO", "MGPSR", "MGPSS", "NGPSS"], 2,
      ["The shifts grow: M +1 is N, A +2 is C, N +3 is Q, G +4 is K, O +5 is T.", "L +1 is M, E +2 is G, M +3 is P, O +4 is S, N +5 is S.", "The code is MGPSS."], "Check the last letter: N +5 is S. Then the first: L +1 is M. That gives MGPSS.", "Compare letter by letter", { trap: [0, "MFNPO moves every letter by one, but the shift grows along the word."] }),
    q("cd-m2", "The words of each sentence are coded in any order. What is the code for “bring”?", ["ko", "la", "pu", "ne"], 0,
      ["“Water” is in the first two sentences, and so is la. So la is water.", "“Cold” is in the first and third, and so is pu. So pu is cold.", "The first sentence has one code left, so bring is ko."], "Cross out codes that appear in another sentence. In the first sentence only ko is left.", "Coded sentences",
      { given: { lines: ["“bring cold water” is coded as “ko la pu”", "“water is clean” is coded as “mi la ne”", "“keep cold clean” is coded as “pu ne so”"] } }),
    q("cd-m3", "If GO is coded as 32 and SHE as 49, what is the code for SOME?", ["58", "62", "64", "56"], 3,
      ["Count from the other end, so Z = 1, Y = 2 and A = 26.", String.raw`GO: G is 20 and O is 12, and $20 + 12 = 32$. SHE: $8 + 19 + 22 = 49$.`, String.raw`SOME: $8 + 12 + 14 + 22 = 56$.`], String.raw`Each letter is 27 minus its position. SOME adds up to 52, and $4 \times 27 - 52 = 56$.`, "Opposite letter"),
    q("cd-m4", "In a code, each vowel is replaced by the next letter of the alphabet and each consonant by the letter before it. How is CHAIR written?", ["DIBJS", "BGBJQ", "BGZHQ", "BGBHQ"], 1,
      ["C, H and R are consonants: they become B, G and Q.", "A and I are vowels: they become B and J.", "In order: BGBJQ."], "Only A and I move forward, to B and J. That leaves BGBJQ.", "Compare letter by letter", { trap: [2, "BGZHQ moves every letter back, including the vowels."] }),
    q("cd-m5", "Suppose blue is called green, green is called red, red is called yellow and yellow is called white. In this language, what colour is fresh grass?", ["Green", "Yellow", "Red", "White"], 2,
      ["Fresh grass is really green.", "Green is called red, so the answer is red."], "Real colour green, called red.", "Compare letter by letter", { trap: [0, "Green is the real colour, but in this language green is called red."] }),

    q("cd-h1", "If STONE is written as FOPUT, how is BRAIN written?", ["CSBJO", "OJBSC", "NIARB", "OJCSB"], 1,
      ["STONE backwards is ENOTS. One step forward on each letter gives FOPUT.", "BRAIN backwards is NIARB.", "One step forward gives OJBSC."], "The code starts from the last letter: N becomes O. It ends with B becoming C: OJBSC.", "Reversed words", { trap: [0, "CSBJO shifts the letters but does not reverse the word."] }),
    q("cd-h2", "If GOLD is written as HQOH, which word is written as XKQH?", ["WIND", "WINE", "WILD", "WAND"], 0,
      ["G +1 is H, O +2 is Q, L +3 is O, D +4 is H.", "To decode, go back by the same amounts.", "X −1 is W, K −2 is I, Q −3 is N, H −4 is D. The word is WIND."], "H at the end means D, as in GOLD, and Q −3 is N: WIND.", "Compare letter by letter"),
    q("cd-h3", "If CAT is coded as 72, DOG as 78 and FISH as 168, what is the code for BIRD?", ["99", "33", "132", "165"], 2,
      [String.raw`CAT: $3 + 1 + 20 = 24$, and $24 \times 3 = 72$. FISH: $6 + 9 + 19 + 8 = 42$, and $42 \times 4 = 168$.`, "So the rule is the total times the number of letters.", String.raw`BIRD: $2 + 9 + 18 + 4 = 33$, and $33 \times 4 = 132$.`], String.raw`$33 \times 4 = 132$.`, "Check the total", { trap: [0, "99 multiplies by 3, but BIRD has 4 letters."] }),
    q("cd-h4", "If RAIN is written as JASN, how is COLD written?", ["XLOW", "YMOX", "DPME", "YMPX"], 3,
      ["Take the opposite letter, then move one step forward: R to I to J, and I to R to S.", "A goes to Z, and one step past Z is A. N goes to M and then N.", "C to X to Y, O to L to M, L to O to P, D to W to X. The code is YMPX."], "Letter plus code always adds up to 28. C is 3, so 25 is Y. D is 4, so 24 is X: YMPX.", "Opposite letters", { trap: [0, "XLOW stops at the opposite letters and forgets the extra step."] }),
    q("cd-h5", "Using the codes and rules given, how is ASKER coded?", ["39175", "59173", "X917X", "39173"], 1,
      ["Letter by letter, ASKER is 3, 9, 1, 7, 5.", "The first letter A is a vowel and the last letter R is a consonant, so the first rule applies.", "Swap the first and last codes: 59173."], "Only the ends change: 5 at the front, 3 at the back, so 59173.", "Compare letter by letter",
      { trap: [0, "39175 leaves out the swapping rule."], given: { lines: ["A = 3, E = 7, K = 1, M = 8, R = 5, S = 9, T = 2", "If the first letter is a vowel and the last is a consonant, swap their two codes.", "If both the first and last letters are consonants, code both of them as X."] } }),
  ],
};
