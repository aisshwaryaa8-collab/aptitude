import type { Topic } from "@/lib/types";
import { q } from "../q";

const blank = "Which choice best completes the sentence?";
const s = (sentence: string) => ({ passage: [`“${sentence}”`] });

export const vocabulary: Topic = {
  slug: "vocabulary",
  summary: "Word meanings, opposites and gaps in sentences, with ways to work out words you don’t know.",
  concept: [
    {
      title: "Let the sentence tell you",
      body: ["Cover the options and put your own simple word in the gap. Then choose the option closest to it."],
    },
    {
      title: "Signal words",
      body: [
        "**So, because, therefore** and **and** carry an idea on. **But, although, yet** and **far from** turn it round.",
        "Find the signal first, and you know whether the gap agrees with the rest of the sentence or goes against it.",
      ],
    },
    {
      title: "Break up a hard word",
      body: ["Many words are made of parts. **Bene-** means good and **mal-** means bad. **In-**, **un-** and **dis-** often mean not. **-less** means without."],
    },
    {
      title: "Words that look alike",
      body: ["Some pairs are easy to mix up: affect and effect, advice and advise, principal and principle, loose and lose."],
    },
  ],
  examples: [
    {
      given: s("Although the hotel looked grand from outside, the rooms were surprisingly ____."),
      question: "What kind of word fits the gap?",
      steps: ["“Although” turns the idea round.", "So the gap must be the opposite of grand.", "Your own word could be “plain”, so choose an option close to that, such as “shabby”."],
      answer: "shabby",
    },
  ],
  formulas: [
    { name: "Affect and effect", rule: "Affect is usually the verb, effect is usually the noun", note: "“The rain affected play. The effect was clear.”" },
    { name: "Two gaps", rule: "Test the easier gap first and cross out every option that fails there", note: "Both words must fit. One good word is not enough." },
    { name: "Opposites", rule: "Say the meaning of the word first, then turn it round", note: "One wrong option is usually a synonym." },
  ],
  shortcuts: [
    {
      name: "Good or bad",
      how: "If you only half know a word, ask whether it feels positive or negative, and match that with the sentence.",
      example: "“Benevolent” starts with bene-, so it is positive. It can’t mean cruel.",
      limits: "Narrows the choice but may leave two options.",
    },
    {
      name: "Remember where you met it",
      how: "Recall a phrase that uses the word. The phrase often gives the meaning.",
      example: "“Scarce resources” tells you that scarce means not enough.",
      limits: "Be careful with words that have more than one meaning.",
    },
  ],
  traps: [
    { mistake: "Choosing a synonym when the question asks for the opposite.", fix: "Underline “opposite” or “closest” before you read the options." },
    { mistake: "Choosing the most difficult word.", fix: "Hard words are often there to tempt you. Pick the one that fits." },
    { mistake: "Missing a small word such as “not” or “far from”.", fix: "One word can turn the whole sentence. Read it again with your answer in place." },
  ],
  questions: [
    q("vo-e1", "Which word is closest in meaning to “rapid”?", ["Steady", "Rough", "Quick", "Loud"], 2, ["Rapid means happening fast.", "Quick means the same."], "Think of “rapid growth”, which is fast growth.", "Remember where you met it"),
    q("vo-e2", "Which word is opposite in meaning to “ancient”?", ["Modern", "Historic", "Large", "Old"], 0, ["Ancient means very old.", "The opposite is modern."], "Very old turned round is new or modern.", "Opposites", { trap: [3, "Old is close to the meaning, not opposite to it."] }),
    q("vo-e3", blank, ["lengthy", "clear", "vague", "strange"], 1, ["Everyone understood at once.", "So the instructions must have been easy to understand, which is clear."], "Easy to understand means clear.", "Let the sentence tell you", { given: s("The instructions were so ____ that everyone understood them at once.") }),
    q("vo-e4", blank, ["annoyed", "reluctant", "careless", "relieved"], 3, ["News that a brother is safe is good news after worry.", "The feeling when worry ends is relief, so she was relieved."], "Worry that has ended: relieved.", "Good or bad", { given: s("She was ____ to hear that her brother had reached home safely after the storm.") }),
    q("vo-e5", "Which word is closest in meaning to “commence”?", ["Finish", "Begin", "Delay", "Repeat"], 1, ["Commence is a formal word for start.", "Begin means the same."], "“The ceremony will commence at ten” means that it will begin at ten.", "Remember where you met it", { trap: [0, "Finish is the opposite."] }),

    q("vo-m1", "Which phrase is closest in meaning to “meticulous”?", ["Very careful about details", "Very fast at work", "Very proud of oneself", "Very generous with money"], 0, ["A meticulous person checks every small thing.", "So it means very careful about details."], "“Meticulous planning” is planning in great detail.", "Remember where you met it"),
    q("vo-m2", "Which word is opposite in meaning to “scarce”?", ["Rare", "Costly", "Plentiful", "Hidden"], 2, ["Scarce means that there is not enough of something.", "The opposite is plentiful, which means more than enough."], "“Scarce resources” are too few, so the opposite is plentiful.", "Opposites", { trap: [0, "Rare is close in meaning to scarce."] }),
    q("vo-m3", blank, ["hesitated", "surrendered", "dispersed", "persevered"], 3, ["“Although” turns the idea round. The team was tired, but it did not stop.", "To keep going in spite of difficulty is to persevere."], "Your own word would be “continued”. Persevered is the closest.", "Signal words", { given: s("Although the team was exhausted, it ____ until the work was finished.") }),
    q("vo-m4", blank, ["effect … affect", "affect … effect", "affect … affect", "effect … effect"], 1, ["The first gap follows “will not”, so it needs a verb: affect.", "The second follows “an”, so it needs a noun: effect."], "Verb first and noun second: affect, then effect.", "Affect and effect", { given: s("The new timings will not ____ the night shift, but they will have an ____ on the morning shift.") }),
    q("vo-m5", blank, ["vague", "candid", "detailed", "truthful"], 0, ["We still don’t know the plan, so the reply was not clear.", "Vague means unclear."], "A reply that leaves you not knowing is vague.", "Let the sentence tell you", { given: s("He gave such a ____ reply that we still have no idea what he plans to do."), trap: [1, "Candid means open and honest, which would have told us the plan."] }),

    q("vo-h1", "Which word is closest in meaning to “ephemeral”?", ["Everlasting", "Spiritual", "Short-lived", "Colourful"], 2, ["Ephemeral means lasting for a very short time.", "Short-lived means the same."], "“Ephemeral fame” is fame that is soon forgotten.", "Remember where you met it", { trap: [0, "Everlasting is the opposite."] }),
    q("vo-h2", "Which word is opposite in meaning to “frugal”?", ["Thrifty", "Extravagant", "Humble", "Hungry"], 1, ["Frugal means careful with money and avoiding waste.", "The opposite is extravagant, which means spending too much."], "Careful with money turned round is extravagant.", "Opposites", { trap: [0, "Thrifty means almost the same as frugal."] }),
    q("vo-h3", blank, ["boastful … useful", "delighted … doubtful", "careless … helpful", "cautious … conclusive"], 3, ["She gave a warning, so she was careful: cautious fits the first gap.", "A small sample can’t prove anything, so it is too small to be conclusive."], "“Warning” points to cautious, and only one option has it.", "Two gaps", { given: s("The scientist was ____ about the early results, warning that the sample was too small to be ____.") }),
    q("vo-h4", blank, ["conciliatory", "provocative", "hostile", "offensive"], 0, ["“Far from being” turns the idea round, and the speech angered both sides.", "So the gap is the opposite of making people angry: conciliatory, which means trying to make peace."], "Far from + peace-making = it made people angry.", "Signal words", { given: s("Far from being ____, the minister’s speech angered both sides in the dispute."), trap: [1, "Provocative means causing anger, which is what the speech did do."] }),
    q("vo-h5", "Which sentence uses “mitigate” correctly?", ["She mitigated her friends to the wedding.", "His family mitigated to Canada last year.", "Planting trees can mitigate the effects of extreme heat.", "The judge mitigated that the story was true."], 2, ["To mitigate something is to make it less severe.", "Trees make the effects of heat less severe, so that sentence is correct."], "Replace it with “reduce”. Only one sentence still makes sense.", "Remember where you met it", { trap: [1, "That sentence needs “migrated”, which means moved to another place."] }),
  ],
};
