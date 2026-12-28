import type { Given, Topic } from "@/lib/types";
import { q } from "../q";

const library: Given = {
  passage: [
    "When the town library in Kesar Nagar began staying open until nine at night, the staff expected a handful of office workers. Instead, most of the evening visitors were school and college students. Many of them shared small homes with large families and had nowhere quiet to read.",
    "The library had not bought a single new book for them. What they wanted was a desk, a lamp and two hours of silence. Within three months the reading hall was full by seven, and the librarian, Mrs Dutta, had to borrow folding chairs from the marriage hall next door. She now keeps a register, so that each desk is given to one person for two hours at a time.",
  ],
};
const buses: Given = {
  passage: [
    "Every extra bus stop looks like a kindness, because it shortens someone’s walk. But each stop also costs the passengers already on board twenty or thirty seconds while the bus slows down, opens its doors and pulls out again. On a route with forty stops, that adds up to a large part of the journey. A city planner who wants faster buses can buy new vehicles or build special lanes, both of which are expensive. Or the planner can remove every third stop, which costs almost nothing.",
    "The difficulty is that the gain and the loss fall on different people. Thousands of riders save a few minutes each and hardly notice. A few dozen people now walk further, and they notice every day. Some of them are old or unwell, and for them an extra two hundred metres is not a small matter. So the complaints that reach the city office are nearly all against the change, even when most riders are better off. A fair plan counts the silent majority, but it also asks who exactly is being made to walk.",
  ],
};
const decisions: Given = {
  passage: [
    "We tend to judge a decision by how it turned out. A doctor who orders a risky operation is praised if the patient recovers and blamed if the patient dies, though the doctor knew exactly the same things in both cases. The habit is natural, since results are visible and reasoning is not. Yet it confuses two questions: was the choice a good one, and was the outcome a good one? In a world with chance in it, sensible choices sometimes fail and foolish ones sometimes succeed.",
    "The confusion does more than hurt feelings. People who expect to be judged by results alone learn to protect themselves. They avoid options that are probably better but would look bad if they failed, and choose options that are probably worse but easy to defend. An organisation that punishes every failure will therefore not get fewer mistakes. It will get the same mistakes, better hidden, and fewer attempts at anything new.",
    "None of this means that results should be ignored. Over many decisions luck evens out, and someone whose choices keep failing is probably choosing badly. The point is that a single result is weak evidence, and that the useful question to ask after a failure is what was known at the time.",
  ],
};

export const readingComprehension: Topic = {
  slug: "reading-comprehension",
  summary: "Finding what a passage says, what it suggests, and what it does not say.",
  concept: [
    {
      title: "Read for the point",
      body: ["After each paragraph, say in a few words what it does: gives a problem, an example, a reason or a limit. Those notes answer most main-idea questions."],
    },
    {
      title: "Go back to the lines",
      body: ["For a question about a detail, find the exact sentence before you look at the options. The right option usually says the same thing in different words."],
    },
    {
      title: "Inference is a small step",
      body: ["An inference is something that must be true if the passage is true. If you need extra knowledge or a guess to reach it, the step is too big."],
    },
    {
      title: "Attitude and purpose",
      body: ["Words such as “yet”, “however” and “none of this means” show where the writer turns. They often mark the writer’s own view."],
    },
  ],
  examples: [
    {
      given: { passage: ["The shop sells more umbrellas in July than in all the other months together. In June the owner moves them from the back shelf to the front door."] },
      question: "Why does the owner move the umbrellas in June?",
      steps: ["The passage doesn’t say it directly.", "Most umbrellas are sold in July, and June is just before it.", "The small, safe step is that the owner is getting ready for the busy month."],
      answer: "To be ready for July, when most umbrellas are sold",
    },
  ],
  formulas: [
    { name: "Main idea", rule: "It covers the whole passage, not one paragraph and not more than the passage", note: "Reject options that are too narrow or too wide." },
    { name: "Word in context", rule: "Put each option back in the sentence and keep the one that leaves the meaning unchanged", note: "The most common meaning of the word is often the wrong one here." },
    { name: "Weaken or support", rule: "Find what the argument depends on, then pick the fact that breaks it or backs it", note: "The fact may be new. You are told to accept it." },
  ],
  shortcuts: [
    {
      name: "Questions first",
      how: "Read the question, but not the options, before the passage. You will notice the right lines as you go.",
      example: "If a question asks “why were chairs borrowed?”, look for the word “chairs”.",
      limits: "Helps with short passages. With long ones, read the first and last sentence of each paragraph first.",
    },
    {
      name: "Doubt the strong words",
      how: "Options with always, never, only, all or none are often wrong, because passages are usually more careful.",
      example: "“Results should never be considered” is stronger than “a single result is weak evidence”.",
      limits: "A strong word can be right if the passage itself is that strong. Check before you reject.",
    },
  ],
  traps: [
    { mistake: "Choosing an option because it is true in real life.", fix: "It must be supported by this passage. Ask which line proves it." },
    { mistake: "Choosing an option that repeats the passage’s words.", fix: "Wrong options often copy words but change the meaning. Compare the whole idea." },
    { mistake: "Taking an example for the main idea.", fix: "The example is there to support a point. Look for the sentence it supports." },
  ],
  questions: [
    q("rc-e1", "What is the main idea of the passage?", ["Libraries should buy more books for students.", "Many students came to the library in the evening because they needed a quiet place to study.", "Office workers do not like to read at night.", "Mrs Dutta is a strict librarian."], 1,
      ["The first paragraph says who came and why: students with nowhere quiet to read.", "The second says what they wanted: a desk, a lamp and silence.", "Together that is the need for a quiet place to study."], "Both paragraphs are about students looking for quiet. Only one option covers that.", "Read for the point", { given: library, trap: [0, "The passage says the library bought no new books, and that this was not what the students wanted."] }),
    q("rc-e2", "Whom did the staff expect to see in the evenings?", ["School students", "Large families", "A few office workers", "People from the marriage hall"], 2,
      ["The first sentence says that the staff “expected a handful of office workers”.", "A handful means a few."], "Look for the word “expected” in the first sentence.", "Go back to the lines", { given: library, trap: [0, "School students are who actually came."] }),
    q("rc-e3", "Why did Mrs Dutta borrow chairs?", ["More people came than the hall had seats for.", "The old chairs were broken.", "A wedding was being held at the library.", "The library wanted to save money."], 0,
      ["The same sentence says that the hall was full by seven.", "So there were not enough seats."], "The reason is in the first half of the sentence: “the reading hall was full by seven”.", "Go back to the lines", { given: library }),
    q("rc-e4", "In the passage, what does “a handful of” mean?", ["A group that is hard to control", "Things held in the hand", "A large crowd of", "A small number of"], 3,
      ["Put each option in the sentence: the staff expected “a small number of” office workers.", "The next sentence begins with “Instead”, and describes a different and larger group."], "Replace the phrase in the sentence. Only “a small number of” fits.", "Word in context", { given: library }),
    q("rc-e5", "What does the register most likely help the library to do?", ["Find out which books are popular", "Share the desks fairly among many visitors", "Collect fees from students", "Close the hall before nine"], 1,
      ["The register gives each desk to one person for two hours at a time.", "The hall is full, so a time limit lets more people have a turn."], "A full hall and a two-hour limit point to sharing.", "Inference is a small step", { given: library }),

    q("rc-m1", "Which sentence best states the main point of the passage?", ["Cities should stop building special bus lanes.", "Bus stops should never be removed, because old people need them.", "Removing stops helps many riders a little and hurts a few noticeably, so a fair plan must weigh both.", "Most people do not care about public transport."], 2,
      ["The first paragraph shows the gain from fewer stops.", "The second shows who loses and why they are heard.", "The last sentence says that a fair plan looks at both groups."], "The last sentence gives both sides. Choose the option that has both.", "Read for the point", { given: buses, trap: [1, "The passage takes the walkers seriously, but it never says that stops must stay."] }),
    q("rc-m2", "According to the passage, why are most complaints against removing stops?", ["Those who lose feel it every day, while those who gain hardly notice.", "Most riders end up with longer journeys.", "The city office ignores letters of support.", "Removing stops is expensive."], 0,
      ["Thousands “save a few minutes each and hardly notice”.", "A few dozen walk further “and they notice every day”.", "People complain about what they notice."], "Look just before the word “So” in the second paragraph. The reason is there.", "Go back to the lines", { given: buses, trap: [1, "The passage says the opposite: most riders are better off."] }),
    q("rc-m3", "Who are “the silent majority” in the last sentence?", ["People who walk further to a stop", "City planners who dislike the plan", "Old and unwell passengers", "The many riders who save time but say nothing about it"], 3,
      ["Majority means most people, and most riders gain a few minutes.", "They are silent because they hardly notice."], "Most plus quiet: the thousands who save time and hardly notice.", "Word in context", { given: buses, trap: [2, "Old and unwell passengers are among the few who lose, and they are not silent."] }),
    q("rc-m4", "Which words best describe the writer’s attitude to removing bus stops?", ["Angry and opposed", "In favour, but careful about those who lose", "Completely uninterested", "In favour, and impatient with complaints"], 1,
      ["The writer points out that it costs almost nothing and helps most riders.", "But the writer also says that the extra walk “is not a small matter” for some.", "So the view is favourable, with care."], "Look for both signs: praise for the cheap gain, and concern in the last sentence.", "Attitude and purpose", { given: buses, trap: [3, "The writer explains the complaints and respects them."] }),
    q("rc-m5", "Which plan would the writer most likely support?", ["Remove stops at random to save time", "Keep every stop and buy new buses", "Remove some stops, but keep those used by many old or unwell people", "Remove any stop from which no complaint has come"], 2,
      ["The writer likes the cheap gain in speed.", "The writer also wants to know “who exactly is being made to walk”.", "Only one plan does both."], "Match both halves of the last sentence: count the many, and look at who walks.", "Inference is a small step", { given: buses }),

    q("rc-h1", "What is the writer’s main argument?", ["Doctors should not be blamed when patients die.", "Results tell us nothing about whether a person decides well.", "Organisations should punish people for hiding their mistakes.", "A decision should be judged mainly by what was known when it was made, not by one result."], 3,
      ["The first paragraph separates a good choice from a good outcome.", "The last sentence says that a single result is weak evidence and that we should ask what was known at the time.", "That is the argument in one line."], "The final sentence begins “The point is”. Match it.", "Read for the point", { given: decisions, trap: [1, "“Nothing” is too strong. The writer says that many results together do tell us something."] }),
    q("rc-h2", "Why does the writer call a single result “weak evidence”?", ["Because results are usually hidden", "Because chance can make a good choice fail or a bad one succeed", "Because people lie about results", "Because experts disagree about what counts as a good result"], 1,
      ["The first paragraph says that with chance in the world, sensible choices sometimes fail and foolish ones sometimes succeed.", "So one result may come from luck, not from the quality of the choice."], "Look for the word “chance”, then “luck evens out” over many decisions.", "Inference is a small step", { given: decisions, trap: [0, "The passage says that results are visible. It is the reasoning that is not."] }),
    q("rc-h3", "According to the passage, what will an organisation that punishes every failure probably get?", ["Workers who choose what is easy to defend over what is probably best", "Fewer mistakes, because people take more care", "Workers who take more risks", "Better records of what went wrong"], 0,
      ["The second paragraph says that people “choose options that are probably worse but easy to defend”.", "It also says that mistakes are better hidden and that fewer new things are tried."], "Find “easy to defend” in the second paragraph.", "Go back to the lines", { given: decisions, trap: [1, "The passage says directly that it will not get fewer mistakes."] }),
    q("rc-h4", "Which fact, if true, would most weaken the writer’s argument about a certain kind of work?", ["Workers in it dislike being criticised.", "Many of its decisions are made quickly.", "In it, luck has almost no effect, so good choices nearly always succeed.", "Its results take years to appear."], 2,
      ["The argument depends on chance: a good choice can still fail.", "If chance hardly matters, one result would show clearly whether the choice was good.", "So a single result would be strong evidence there."], "Ask what the argument needs. It needs chance, so remove chance.", "Weaken or support", { given: decisions }),
    q("rc-h5", "What is the purpose of the last paragraph?", ["To give a new example of the problem", "To make clear that the writer is not saying results never matter", "To admit that the argument is wrong", "To describe how organisations can hide failure"], 1,
      ["It opens with “None of this means that results should be ignored”.", "It then explains when results do matter: over many decisions.", "So it limits the claim without giving it up."], "“None of this means” signals a limit on what was said before.", "Attitude and purpose", { given: decisions, trap: [2, "The writer keeps the argument and repeats it in the last sentence."] }),
  ],
};
