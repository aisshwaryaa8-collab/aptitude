import type { Question, Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;
const options: Question["options"] = ["Statement I alone is enough", "Statement II alone is enough", "Both statements together are needed", "Even both together are not enough"];
const s = (first: string, second: string) => ({ passage: [`**Statement I:** ${first}`, `**Statement II:** ${second}`] });

export const dataSufficiency: Topic = {
  slug: "data-sufficiency",
  summary: "You don’t need the answer, only whether the facts given are enough to find exactly one.",
  concept: [
    {
      title: "Enough means exactly one answer",
      body: [
        "Facts are enough only if they lead to **one** definite value, or to a definite yes or a definite no.",
        "A definite “no” is enough. “Sometimes yes, sometimes no” is not.",
      ],
    },
    {
      title: "Test each statement alone",
      body: ["Cover statement II and use only I. Then cover I and use only II. Combine them only if both fail alone."],
    },
    {
      title: "Know the options",
      body: ["Here one of four answers is right: I alone, II alone, both together, or not even both. Many tests add a fifth: “each statement alone is enough”. Read the list on the day."],
    },
  ],
  examples: [
    {
      given: s("The sum of the two numbers is 10.", "Their difference is 4."),
      question: "What is the larger of two numbers?",
      steps: ["I alone allows 9 and 1, 8 and 2 and many more.", "II alone allows 5 and 1, 6 and 2 and many more.", "Together only 7 and 3 fit."],
      answer: "Both statements together are needed",
    },
  ],
  formulas: [
    { name: "Two unknowns", rule: "Two unknowns usually need two different equations", note: "Unless the question asks for the very combination one equation gives." },
    { name: "Same equation twice", rule: "One equation that is a multiple of the other adds nothing new", note: "For example x + y = 5 and 2x + 2y = 10." },
    { name: "Squares lose the sign", tex: r`x^2 = 16 \Rightarrow x = 4 \text{ or } x = -4`, note: "A cube keeps the sign, so it gives one value." },
  ],
  shortcuts: [
    {
      name: "Find two cases",
      how: "To show a statement is not enough, find two examples that fit it but give different answers.",
      example: "“n is odd” for “is n prime?”: 7 says yes, 9 says no. Not enough.",
      limits: "Failing to find a second case is not proof. Check with algebra as well.",
    },
    {
      name: "Stop before calculating",
      how: "As soon as you know one value must come out, you are done. Don’t work it out.",
      example: r`$3x + 7 = 52$ has one solution, so it is enough. Move on.`,
      limits: "Be careful with squares, which can have two solutions.",
    },
  ],
  traps: [
    { mistake: "Carrying statement I into the test of statement II.", fix: "Forget I completely when you test II alone." },
    { mistake: "Assuming numbers are positive or whole.", fix: "Unless the question says so, try negatives, zero and fractions." },
    { mistake: "Choosing “both” because both were used.", fix: "If one alone was already enough, the right answer is that statement alone." },
  ],
  questions: [
    q("su-e1", "What is the value of x?", options, 0, [r`I: $x = 10 - 3$, one value, so it is enough.`, "II: x could be 6, 7 or any larger number, so it is not enough.", "Statement I alone is enough."], "A simple equation in one unknown gives one value. A range doesn’t.", "Test each statement alone", { given: s("x + 3 = 10", "x is greater than 5.") }),
    q("su-e2", "Is the whole number n even?", options, 1, ["I: 3 is odd and 6 is even, so it is not enough.", "II: every multiple of 4 is even, a definite yes.", "Statement II alone is enough."], "Multiples of 4 are always even. Multiples of 3 can be either.", "Find two cases", { given: s("n is a multiple of 3.", "n is a multiple of 4.") }),
    q("su-e3", "What is the area of a rectangle?", options, 2, ["I gives only the length. II gives only the width.", r`Together the area is $8 \times 5 = 40$ square cm.`, "Both statements together are needed."], "Area needs length and width, and each statement gives one of them.", "Two unknowns", { given: s("Its length is 8 cm.", "Its width is 5 cm.") }),
    q("su-e4", "How old is Riya?", options, 3, ["I links Riya to Sam, but Sam’s age is not given.", "II only says that Sam is older than Tina.", "No actual age appears anywhere. Even both together are not enough."], "Without a single age, only comparisons are possible.", "Enough means exactly one answer", { given: s("Riya is 4 years older than Sam.", "Sam is older than Tina.") }),
    q("su-e5", "On which day of the week does the 10th of a certain month fall?", options, 0, ["I: the 10th is exactly 7 days after the 3rd, so it is also a Monday.", "II: the length of the month says nothing about days of the week.", "Statement I alone is enough."], "One known date in a month fixes all the others.", "Stop before calculating", { given: s("The 3rd of that month is a Monday.", "That month has 30 days.") }),

    q("su-m1", "What is the value of x + y?", options, 0, [r`I: divide by 2 and $x + y = 9$. That is exactly what is asked.`, "II: 4 and 1 add up to 5, but 5 and 2 add up to 7. It is not enough.", "Statement I alone is enough."], "You need the sum, not x and y themselves. I gives the sum directly.", "Two unknowns", { given: s("2x + 2y = 18", "x − y = 3") }),
    q("su-m2", "Is x greater than y?", options, 2, [r`I: $3^2 > 2^2$ with x larger, but $(-3)^2 > 2^2$ with x smaller. It is not enough.`, "II says nothing about which is larger.", "If both are positive, the larger square comes from the larger number.", "Both statements together are needed."], "Squares hide the sign, and II removes that doubt.", "Squares lose the sign", { given: s("x² is greater than y².", "x and y are both positive.") }),
    q("su-m3", "What profit per cent was made on an article?", options, 0, [r`I: take a selling price of 5, so the cost is 4. The profit is $\frac{1}{4} = 25\%$ whatever the price.`, "II: ₹50 on ₹100 is 50%, but ₹50 on ₹500 is 10%. It is not enough.", "Statement I alone is enough."], "A percentage needs only the ratio of cost to selling price.", "Enough means exactly one answer", { given: s("The cost price was four fifths of the selling price.", "The profit was ₹50.") }),
    q("su-m4", "What is a certain two-digit number?", options, 3, ["I allows 18, 27, 36 and others. II allows 14, 25, 36 and others.", "Together the digits must be 6 and 3, but both 36 and 63 fit.", "Even both together are not enough."], "Neither statement says which digit comes first, so 36 and 63 both survive.", "Find two cases", { given: s("Its digits add up to 9.", "Its digits differ by 3.") }),
    q("su-m5", "Who is the tallest of A, B and C?", options, 2, ["I leaves C out, and II leaves B out.", "Together C is taller than A, and A is taller than B, so C is the tallest.", "Both statements together are needed."], "Join them into one chain: C, A, B.", "Test each statement alone", { given: s("A is taller than B.", "C is taller than A.") }),

    q("su-h1", "What is the whole number n, if n is from 10 to 20?", options, 2, ["I: n could be 11, 13, 17 or 19.", r`II: $n - 1$ is 9 or 16, so n is 10 or 17.`, "Only 17 is in both lists. Both statements together are needed."], "Write both short lists and look for what they share. They share only 17.", "Find two cases", { given: s("n is a prime number.", "n − 1 is a perfect square.") }),
    q("su-h2", "What is the value of x?", options, 1, ["I: x could be 4 or −4, so it is not enough.", r`II: only 4 works, because $4^3 = 64$ and a negative number has a negative cube.`, "Statement II alone is enough."], "A square leaves two values, but a cube leaves one.", "Squares lose the sign", { given: s("x² = 16", "x³ = 64") }),
    q("su-h3", "What is the speed of a train that moves at a constant speed?", options, 2, ["I: the length is 10 times the speed in m/s, but both are unknown.", "II: the length plus 200 is 20 times the speed. Again both are unknown.", r`Together the platform alone takes $20 - 10 = 10$ seconds, so the speed is $200 \div 10 = 20$ m/s.`, "Both statements together are needed."], "Two unknowns, length and speed, and two different equations.", "Two unknowns", { given: s("The train passes a pole in 10 seconds.", "The train crosses a 200 m platform in 20 seconds.") }),
    q("su-h4", "Is the whole number n divisible by 6?", options, 0, ["I: if 2 and 3 divide the cube of n, they must divide n itself. That is a definite yes.", r`II: n can be 2, since $2^2 = 4$, or it can be 6. One says no and the other yes.`, "Statement I alone is enough."], "Primes that divide a power of n already divide n, so I settles it. II never mentions 3.", "Find two cases", { given: s("n³ is divisible by 6.", "n² is divisible by 4.") }),
    q("su-h5", "What is the average age of A, B and C?", options, 3, ["The average needs A + B + C.", "I and II have B in common, so adding them counts B twice.", "B = 10 gives 30, 10 and 40, a total of 80. B = 20 gives 20, 20 and 30, a total of 70.", "Even both together are not enough."], "Three unknowns and two equations, and no way to combine them into A + B + C.", "Two unknowns", { given: s("The ages of A and B add up to 40.", "The ages of B and C add up to 50.") }),
  ],
};
