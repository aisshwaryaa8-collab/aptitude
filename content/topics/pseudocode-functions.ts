import type { Question, Topic } from "@/lib/types";
import { q } from "../q";

const ask = "What does this code print?";
type Trap = [Question["answer"], string];
const c = (code: string, trap?: Trap) => ({ given: { code: code.trim() }, ...(trap && { trap }) });

export const pseudocodeFunctions: Topic = {
  slug: "pseudocode-functions",
  summary: "Functions that call functions, functions that call themselves, and lists of values.",
  concept: [
    {
      title: "A function call is a value",
      body: ["Replace the call by what it returns. In f(f(3)), work out the inner call first, then use its result in the outer one."],
    },
    {
      title: "Recursion needs a stopping case",
      body: ["A recursive function calls itself with a smaller input until it reaches a case that returns directly. Write the calls down to that case, then fill in the results on the way back up."],
    },
    {
      title: "Arrays start at 0",
      body: ["Here the first item is arr[0]. An array of 5 items ends at arr[4]. Some tests start at 1, so read the instructions."],
    },
    {
      title: "Copies and shared arrays",
      body: ["A number passed to a function is usually **copied**, so changing it inside does nothing outside. An array is usually **shared**, so changes to its items stay. The questions here say which applies."],
    },
  ],
  examples: [
    {
      given: { code: "function f(n)\n  if n == 0 then\n    return 1\n  end if\n  return 2 * f(n - 1)\nend function\n\nprint f(4)" },
      question: "What does this code print?",
      steps: ["f(0) returns 1, the stopping case.", "Each step up doubles it: f(1) is 2, f(2) is 4, f(3) is 8.", "f(4) is 16."],
      answer: "16",
    },
  ],
  formulas: [
    { name: "Factorial", rule: "f(n) = n × f(n − 1), with f(0) = 1", note: "5 gives 120 and 6 gives 720." },
    { name: "Sum to n", tex: String.raw`\frac{n(n + 1)}{2}`, note: "What n + f(n − 1) with f(0) = 0 works out." },
    { name: "Fibonacci", rule: "Each term is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13", note: "f(0) = 0 and f(1) = 1." },
    { name: "Greatest common divisor", rule: "gcd(a, b) = gcd(b, a mod b), and gcd(a, 0) = a", note: "Another name for the HCF." },
  ],
  shortcuts: [
    {
      name: "Build from the bottom",
      how: "Don’t expand the biggest call. Start from the stopping case and list the results up to the one you need.",
      example: "For f(6) in a Fibonacci function, write 0, 1, 1, 2, 3, 5, 8 and read off the last.",
      limits: "Works when each call depends only on smaller inputs.",
    },
    {
      name: "Before or after the call",
      how: "A print before the recursive call shows values on the way down. A print after it shows them on the way back.",
      example: "Print n and then call with n − 1: 3 2 1. Call first and then print: 1 2 3.",
      limits: "With two recursive calls you need to draw the tree of calls.",
    },
  ],
  traps: [
    { mistake: "Taking arr[2] as the second item.", fix: "Counting from 0, arr[2] is the third item." },
    { mistake: "Thinking a function changed your variable.", fix: "If the number was copied, the original stays as it was unless the code assigns the returned value." },
    { mistake: "Reading old array values inside a loop.", fix: "If the loop changes items, later rounds see the new values. Rewrite the array after every change." },
  ],
  questions: [
    q("fn-e1", ask, ["7", "13", "15", "14"], 2, ["Inner call: f(3) is 3 × 2 + 1, which is 7.", "Outer call: f(7) is 7 × 2 + 1, which is 15."], "3 gives 7, and 7 gives 15.", "A function call is a value",
      c("function f(x)\n  return x * 2 + 1\nend function\n\nprint f(f(3))", [0, "7 is only the inner call."])),
    q("fn-e2", ask, ["15", "8", "4", "16"], 0, ["Positions start at 0: arr[0] is 4 and arr[1] is 8.", "arr[2] is 15."], "Index 2 is the third item, 15.", "Arrays start at 0",
      c("// The first position is 0.\narr = [4, 8, 15, 16]\nprint arr[2]", [1, "8 is the second item, which is arr[1]."])),
    q("fn-e3", ask, ["15", "24", "20", "120"], 3, ["The function multiplies n by the result for n − 1, down to 1.", String.raw`$5 \times 4 \times 3 \times 2 \times 1 = 120$.`], "It is a factorial, and for 5 that is 120.", "Factorial",
      c("function f(n)\n  if n <= 1 then\n    return 1\n  end if\n  return n * f(n - 1)\nend function\n\nprint f(5)", [0, "15 adds the numbers, but the code multiplies them."])),
    q("fn-e4", ask, ["3", "9", "7", "2"], 1, ["m starts as 3.", "9 is greater than 3, so m becomes 9. Neither 2 nor 7 is greater.", "It prints 9."], "The loop finds the largest item, 9.", "Build from the bottom",
      c("arr = [3, 9, 2, 7]\nm = arr[0]\nfor i = 1 to 3\n  if arr[i] > m then\n    m = arr[i]\n  end if\nend for\nprint m")),
    q("fn-e5", ask, ["15", "10", "5", "20"], 2, ["The function gets a copy of a and adds 10 to the copy.", "a itself never changes, so it prints 5."], "Only the copy changes, so a is still 5.", "Copies and shared arrays",
      c("// Numbers are passed as copies.\nfunction change(x)\n  x = x + 10\nend function\n\na = 5\nchange(a)\nprint a", [0, "15 is the value of the copy inside the function."])),

    q("fn-m1", ask, ["21", "720", "15", "36"], 0, ["Each call adds n to the result for n − 1.", String.raw`$6 + 5 + 4 + 3 + 2 + 1 + 0 = 21$.`], String.raw`$\frac{6 \times 7}{2} = 21$.`, "Sum to n",
      c("function f(n)\n  if n == 0 then\n    return 0\n  end if\n  return n + f(n - 1)\nend function\n\nprint f(6)", [1, "720 multiplies, but this function adds."])),
    q("fn-m2", ask, ["8", "21", "12", "13"], 3, ["f(0) is 0 and f(1) is 1. After that, each value is the sum of the two before it.", "f(2) to f(7): 1, 2, 3, 5, 8, 13.", "It prints 13."], "Fibonacci from position 0: 0, 1, 1, 2, 3, 5, 8, 13.", "Fibonacci",
      c("function f(n)\n  if n < 2 then\n    return n\n  end if\n  return f(n - 1) + f(n - 2)\nend function\n\nprint f(7)", [0, "8 is f(6). Counting starts from f(0) = 0."])),
    q("fn-m3", ask, ["7", "10", "4", "15"], 1, ["arr[1] becomes 2 + 1, which is 3.", "arr[2] becomes 3 + 3, which is 6, because arr[1] is already 3.", "arr[3] becomes 4 + 6, which is 10."], String.raw`Each item becomes the sum of everything up to it: $1 + 2 + 3 + 4 = 10$.`, "Arrays start at 0",
      c("// The first position is 0.\narr = [1, 2, 3, 4, 5]\nfor i = 1 to 4\n  arr[i] = arr[i] + arr[i - 1]\nend for\nprint arr[3]", [0, "7 adds the old values 4 and 3, but arr[2] had already become 6."])),
    q("fn-m4", ask, ["1 2 3 4", "4 3 2 1", "4", "0 1 2 3 4"], 0, ["Each call first calls show with a smaller number, and prints only afterwards.", "So the deepest call, n = 1, prints first. show(0) prints nothing.", "The output is 1 2 3 4."], "The print comes after the call, so values appear on the way back: 1 2 3 4.", "Before or after the call",
      c("function show(n)\n  if n > 0 then\n    show(n - 1)\n    print n\n  end if\nend function\n\nshow(4)", [1, "4 3 2 1 would need the print before the call."])),
    q("fn-m5", ask, ["2", "18", "6", "12"], 2, ["f(48, 18): 48 mod 18 is 12, so it calls f(18, 12).", "18 mod 12 is 6, so it calls f(12, 6). 12 mod 6 is 0, so it calls f(6, 0).", "b is 0, so it returns 6."], "This finds the greatest common divisor, and for 48 and 18 that is 6.", "Greatest common divisor",
      c("function f(a, b)\n  if b == 0 then\n    return a\n  end if\n  return f(b, a mod b)\nend function\n\nprint f(48, 18)", [3, "12 is the first remainder, but the calls go on until the remainder is 0."])),

    q("fn-h1", ask, ["5", "3", "4", "2"], 1, ["f(10): 10 is even, so it equals f(5).", "f(5) is f(2) + f(3). f(2) equals f(1), which is 1.", String.raw`f(3) is f(1) + f(2), which is $1 + 1 = 2$. So f(5) is $1 + 2 = 3$.`], "Build up: f(1) = 1, f(2) = 1, f(3) = 2, f(5) = 1 + 2. f(10) is the same, 3.", "Build from the bottom",
      c("function f(n)\n  if n <= 1 then\n    return 1\n  end if\n  if n mod 2 == 0 then\n    return f(n div 2)\n  end if\n  return f(n div 2) + f(n div 2 + 1)\nend function\n\nprint f(10)")),
    q("fn-h2", ask, ["8", "5", "9", "15"], 3, ["Count the calls. f(0) and f(1) are 1 call each.", "Any other call costs 1 plus the calls for n − 1 and n − 2.", String.raw`f(2): $1 + 1 + 1 = 3$. f(3): $1 + 3 + 1 = 5$. f(4): $1 + 5 + 3 = 9$. f(5): $1 + 9 + 5 = 15$.`], "List the counts: 1, 1, 3, 5, 9, 15.", "Build from the bottom",
      c("// calls is shared by all calls of f.\ncalls = 0\nfunction f(n)\n  calls = calls + 1\n  if n <= 1 then\n    return 1\n  end if\n  return f(n - 1) + f(n - 2)\nend function\n\nf(5)\nprint calls", [0, "8 is the value that f(5) returns, not the number of calls."])),
    q("fn-h3", ask, ["1 2 4 5 8", "1 5 4 2 8", "1 4 2 5 8", "5 1 4 2 8"], 2, ["5 and 1 swap: 1 5 4 2 8.", "5 and 4 swap: 1 4 5 2 8. Then 5 and 2 swap: 1 4 2 5 8.", "5 and 8 are in order. The output is 1 4 2 5 8."], "One pass carries 5 along until it meets something bigger: 1 4 2 5 8.", "Arrays start at 0",
      c("// The first position is 0.\narr = [5, 1, 4, 2, 8]\nfor i = 0 to 3\n  if arr[i] > arr[i + 1] then\n    t = arr[i]\n    arr[i] = arr[i + 1]\n    arr[i + 1] = t\n  end if\nend for\nprint arr", [0, "1 2 4 5 8 is fully sorted, but this is only one pass."])),
    q("fn-h4", ask, ["7 7", "2 7", "7 12", "2 12"], 0, ["The array is shared, so list[1] = x changes a[1] to 7.", "x is a copy of n, so adding 5 to x leaves n at 7.", "The output is 7 7."], "Array items change, copied numbers don’t: 7 7.", "Copies and shared arrays",
      c("// Arrays are shared.\n// Numbers are passed as copies.\nfunction f(list, x)\n  list[1] = x\n  x = x + 5\nend function\n\na = [1, 2, 3]\nn = 7\nf(a, n)\nprint a[1], n", [2, "7 12 treats n as shared, but it was copied."])),
    q("fn-h5", ask, ["3 5", "2 5", "2 4", "1 5"], 1, ["Round 1: mid is 7 div 2, which is 3. arr[3] is 12, less than 23, so low becomes 4.", "Round 2: mid is 11 div 2, which is 5. arr[5] is 23, so the loop stops.", "The output is 2 5."], "Binary search checks position 3 and then position 5, where it finds 23: 2 5.", "Arrays start at 0",
      c("// The first position is 0.\narr = [2, 5, 8, 12, 16, 23, 38, 56]\nlow = 0\nhigh = 7\nsteps = 0\nwhile low <= high\n  mid = (low + high) div 2\n  steps = steps + 1\n  if arr[mid] == 23 then\n    break\n  end if\n  if arr[mid] < 23 then\n    low = mid + 1\n  else\n    high = mid - 1\n  end if\nend while\nprint steps, mid")),
  ],
};
