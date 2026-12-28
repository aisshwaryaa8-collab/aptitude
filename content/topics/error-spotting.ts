import type { Topic } from "@/lib/types";
import { q } from "../q";

const part = "One part of this sentence may have an error. Which part is it?";
const pick = "Which sentence is correct?";
const s = (sentence: string) => ({ passage: [`“${sentence}”`] });

export const errorSpotting: Topic = {
  slug: "error-spotting",
  summary: "A small set of grammar rules covers most of the errors that tests use.",
  concept: [
    {
      title: "Find the real subject",
      body: ["The verb agrees with the main noun, not with the nearest one. In “the list of names”, the subject is **list**, so the verb is singular.", "Phrases such as “along with”, “as well as” and “together with” don’t make the subject plural."],
    },
    {
      title: "Tense must fit the time",
      body: ["A finished time such as yesterday, last week or in 2020 takes the simple past: “she **finished** it yesterday”, not “she has finished it yesterday”."],
    },
    {
      title: "Keep lists in one form",
      body: ["Items joined by “and” or “or” should have the same form: “reading, writing and **drawing**”, not “reading, writing and to draw”."],
    },
    {
      title: "Compare like with like",
      body: ["Compare a road with a road, not with a town. “That of” and “those of” help you do this without repeating the noun."],
    },
    {
      title: "Opening phrases need an owner",
      body: ["A phrase such as “Walking home,” describes the subject that comes next. In “Walking home, the rain began”, it says that the rain was walking."],
    },
  ],
  examples: [
    {
      given: s("The quality of these mangoes are excellent."),
      question: "What is wrong with this sentence?",
      steps: ["The main noun is “quality”, which is singular.", "“Mangoes” is only part of the phrase after “of”.", "So the verb must be “is”."],
      answer: "“are” should be “is”",
    },
  ],
  formulas: [
    { name: "Singular words", rule: "Each, every, either, neither, everyone and nobody take a singular verb", note: "“Each of the boys has a ticket.”" },
    { name: "Fixed pairs", rule: "No sooner … than, hardly … when, neither … nor, not only … but also", note: "If one half is there, look for the other." },
    { name: "Unreal past", rule: "If I had known, I would have come", note: "“Would have” never goes in the “if” part." },
    { name: "After a preposition", rule: "Use me, him, her, us or them", note: "“Between you and me”, “for him and her”." },
    { name: "Comparing two", rule: "Use -er or more, never both", note: "“Wider” or “more useful”, not “more wider”." },
    { name: "Advice and orders", rule: "Recommend, suggest or insist that something be done", note: "The plain form “be” is used after “that”." },
  ],
  shortcuts: [
    {
      name: "Cut out the middle",
      how: "Strike out the words between the subject and the verb, then read what is left.",
      example: "“The box of old photographs were lost” becomes “the box were lost”, which is clearly wrong.",
      limits: "Only for agreement errors. The part you cut may hold a different error.",
    },
    {
      name: "Check in a fixed order",
      how: "Look at the verb, then the tense, then pronouns, then prepositions, then pairs.",
      example: "In most test sentences the error is in one of these five places.",
      limits: "If all five are fine, trust it and choose “No error”.",
    },
  ],
  traps: [
    { mistake: "Always expecting an error.", fix: "“No error” is sometimes right. Don’t invent a problem." },
    { mistake: "Choosing what sounds familiar.", fix: "“Between you and I” is common in speech but wrong in a test." },
    { mistake: "Matching the verb to the nearest noun.", fix: "In “one of my friends is here”, the subject is “one”." },
  ],
  questions: [
    q("er-e1", part, ["The list of books", "are kept", "in the top drawer", "No error"], 1, ["The subject is “list”, which is singular.", "So the verb should be “is kept”."], "Cut out “of books”: the list are kept. The verb is wrong.", "Find the real subject", { given: s("The list of books / are kept / in the top drawer.") }),
    q("er-e2", pick, ["She has completed the report yesterday evening.", "She have completed the report yesterday evening.", "She completed the report yesterday evening.", "She had complete the report yesterday evening."], 2, ["“Yesterday evening” is a finished time, so the simple past is needed.", "The correct form is “completed”."], "Finished time means simple past.", "Tense must fit the time", { trap: [0, "“Has completed” can’t be used with a finished time such as yesterday."] }),
    q("er-e3", "Which word should replace “with” in this sentence?", ["to", "by", "for", "from"], 0, ["The usual phrase is “married to” someone.", "So “with” should be “to”."], "Learn it as one phrase: married to.", "Check in a fixed order", { given: s("My cousin is married with a doctor.") }),
    q("er-e4", part, ["Neither of the two answers", "were correct,", "so we tried again", "No error"], 1, ["“Neither” takes a singular verb in formal English.", "So “were correct” should be “was correct”."], "Neither means “not one”, so it is singular.", "Singular words", { given: s("Neither of the two answers / were correct, / so we tried again.") }),
    q("er-e5", part, ["Each of the players", "has received", "a new pair of shoes", "No error"], 3, ["“Each” is singular, and “has” agrees with it.", "“A pair of shoes” is also correct.", "There is no error."], "Each goes with has. Nothing else is wrong.", "Singular words", { given: s("Each of the players / has received / a new pair of shoes."), trap: [1, "“Has received” is right, because the subject is “each”, not “players”."] }),

    q("er-m1", pick, ["This road is more wider than the old one.", "This road is most wide than the old one.", "This road is wide than the old one.", "This road is wider than the old one."], 3, ["Two things are compared, so use the -er form.", "“More” and “-er” are never used together."], "One marker is enough: wider.", "Comparing two"),
    q("er-m2", pick, ["Meera likes reading, swimming and cooking.", "Meera likes reading, swimming and to cook.", "Meera likes to read, swimming and cooking.", "Meera likes reading, to swim and cooking."], 0, ["All three items should have the same form.", "Reading, swimming and cooking all end in -ing."], "Look at the endings: only one sentence has three alike.", "Keep lists in one form"),
    q("er-m3", pick, ["Walking to the station, the rain started.", "Walking to the station, my umbrella broke.", "While I was walking to the station, the rain started.", "Having walked to the station, the rain started."], 2, ["An opening phrase like “walking to the station” describes the next subject.", "Rain and umbrellas don’t walk.", "“While I was walking” names the person, so it is correct."], "Ask who was walking. Only one sentence says it.", "Opening phrases need an owner"),
    q("er-m4", part, ["If I would have known", "about the test,", "I would have studied harder", "No error"], 0, ["“Would have” can’t be used in the “if” part.", "It should be “If I had known”."], "“If” with “would have” is the usual error.", "Unreal past", { given: s("If I would have known / about the test, / I would have studied harder.") }),
    q("er-m5", part, ["No sooner had the bell rung", "when the students", "ran out of the class", "No error"], 1, ["“No sooner” goes with “than”.", "So “when the students” should be “than the students”."], "No sooner … than. Hardly … when.", "Fixed pairs", { given: s("No sooner had the bell rung / when the students / ran out of the class.") }),

    q("er-h1", part, ["The manager, along with his two assistants,", "were asked", "to attend the meeting", "No error"], 1, ["The subject is “the manager”. “Along with his two assistants” is extra information.", "So the verb should be “was asked”."], "Cut out the words between the commas: the manager were asked.", "Find the real subject", { given: s("The manager, along with his two assistants, / were asked / to attend the meeting."), trap: [0, "The first part is correct. “Along with” simply doesn’t make the subject plural."] }),
    q("er-h2", pick, ["The committee recommended that the fee to be reduced.", "The committee recommended that the fee reducing.", "The committee recommended the fee be reduce.", "The committee recommended that the fee be reduced."], 3, ["After “recommend that”, use the plain form of the verb.", "With a passive meaning that is “be reduced”."], "Recommend that + something + be done.", "Advice and orders"),
    q("er-h3", part, ["Hardly had we reached", "the platform", "than the train left", "No error"], 2, ["“Hardly” goes with “when”.", "So “than the train left” should be “when the train left”."], "Hardly … when. No sooner … than.", "Fixed pairs", { given: s("Hardly had we reached / the platform / than the train left.") }),
    q("er-h4", part, ["Between you and I,", "the plan", "has little chance of success", "No error"], 0, ["“Between” is a preposition, so the pronoun after it must be “me”.", "It should be “Between you and me”."], "Try the pronoun alone after another preposition: “for me”, not “for I”.", "After a preposition", { given: s("Between you and I, / the plan / has little chance of success.") }),
    q("er-h5", pick, ["The roads in this town are better than the next town.", "The roads in this town are better than that in the next town.", "The roads in this town are better than those in the next town.", "The roads in this town are more better than those in the next town."], 2, ["Roads must be compared with roads, not with a town.", "“Roads” is plural, so the word needed is “those”.", "“More better” is a double comparison and is wrong."], "Plural roads need “those”, and one comparison word is enough.", "Compare like with like"),
  ],
};
