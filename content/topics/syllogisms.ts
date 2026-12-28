import type { Question, Topic } from "@/lib/types";
import { q } from "../q";

const usual: Question["options"] = ["Only conclusion I follows", "Only conclusion II follows", "Both conclusions follow", "Neither conclusion follows"];

/** Statements and two conclusions, shown above the question. */
const s = (statements: string, first: string, second: string) => ({
  passage: [`**Statements:** ${statements}`, `**Conclusion I:** ${first}`, `**Conclusion II:** ${second}`],
});
const ask = "Take the statements as true, even if they sound odd. Which conclusion must follow?";

export const syllogisms: Topic = {
  slug: "syllogisms",
  summary: "Deciding what must be true from statements with all, some, no and only.",
  concept: [
    {
      title: "Must be true, not could be true",
      body: ["A conclusion follows only if it is true in **every** picture that fits the statements. If you can draw one picture where it fails, it does not follow."],
    },
    {
      title: "What each statement says",
      body: [
        "**All A are B:** the A circle is inside the B circle. **No A are B:** the circles don’t touch.",
        "**Some A are B:** at least one thing is in both. It does not tell you that some A are not B.",
        "In these tests, every group named has at least one member.",
      ],
    },
    {
      title: "Which ones turn round",
      body: ["“Some A are B” also means “some B are A”. “No A are B” also means “no B are A”. But “all A are B” only gives “**some** B are A”."],
    },
    {
      title: "Only means the reverse",
      body: ["“Only A are B” says that everything in B is in A, so it is the same as “all B are A”."],
    },
  ],
  examples: [
    {
      given: s("All pens are tools. Some tools are red things.", "Some pens are red things.", "Some red things are tools."),
      question: "Which conclusion follows?",
      steps: ["The red tools might not be pens, so I can fail.", "“Some tools are red things” turns round, so II is always true."],
      answer: "Only conclusion II follows",
    },
  ],
  formulas: [
    { name: "All + All", rule: "All A are B, all B are C: all A are C", note: "The chain can be as long as you like." },
    { name: "All + No", rule: "All A are B, no B are C: no A are C", note: "If B never touches C, nothing inside B can." },
    { name: "Some + All", rule: "Some A are B, all B are C: some A are C", note: "The shared members are carried into C." },
    { name: "Some + No", rule: "Some A are B, no B are C: some A are not C", note: "It does not tell you that no A are C." },
    { name: "All + Some", rule: "All A are B, some B are C: nothing certain about A and C", note: "The same goes for some + some." },
  ],
  shortcuts: [
    {
      name: "Try to break it",
      how: "Draw the circles so that the conclusion is false. If the statements still hold, reject the conclusion.",
      example: "All cats are animals. Some animals are wild. Draw the wild ones away from the cats, and “some cats are wild” fails.",
      limits: "You need only one failing picture to reject, but accepting needs every picture to work.",
    },
    {
      name: "Either one or the other",
      how: "If two conclusions are “some A are B” and “no A are B” and neither is certain, exactly one of them must be true.",
      example: "“Some cups are bowls” or “no cups are bowls”: one of them is always right.",
      limits: "Both must be about the same two groups, and neither may be certain on its own.",
    },
  ],
  traps: [
    { mistake: "Using what you know about the real world.", fix: "If the statement says all birds are stones, accept it. Only the logic is tested." },
    { mistake: "Turning “all A are B” into “all B are A”.", fix: "All roses are flowers, but not all flowers are roses." },
    { mistake: "Reading “some are” as “some are not”.", fix: "“Some A are B” can still be true when all A are B." },
  ],
  questions: [
    q("sy-e1", ask, usual, 0, ["Roses are inside flowers, and flowers are inside plants, so all roses are plants. I follows.", "There may be plants that are not roses, so II fails.", "So only conclusion I follows."], "All + All gives I. II turns “all” round, which is not allowed.", "All + All",
      { given: s("All roses are flowers. All flowers are plants.", "All roses are plants.", "All plants are roses.") }),
    q("sy-e2", ask, usual, 1, ["Cats and dogs don’t touch, but cats may still be other pets, so I can fail.", "All dogs are pets, so some pets are dogs. II follows.", "So only conclusion II follows."], "II is “all dogs are pets” turned round correctly.", "Which ones turn round",
      { given: s("No cats are dogs. All dogs are pets.", "No cats are pets.", "Some pets are dogs.") }),
    q("sy-e3", ask, usual, 2, ["Some teachers are singers, and every singer is an artist, so those teachers are artists. I follows.", "All singers are artists, so some artists are singers. II follows.", "So both conclusions follow."], "Some + All gives I, and turning “all” into “some” gives II.", "Some + All",
      { given: s("Some teachers are singers. All singers are artists.", "Some teachers are artists.", "Some artists are singers.") }),
    q("sy-e4", ask, usual, 3, ["The cups that are plates and the spoons that are plates may be different plates.", "So I can fail, and II says even more than I, so it can fail too.", "So neither conclusion follows."], "Some + some proves nothing about the two ends.", "All + Some",
      { given: s("Some cups are plates. Some plates are spoons.", "Some cups are spoons.", "All cups are spoons.") }),
    q("sy-e5", ask, usual, 0, ["All trains are inside buses, and buses never touch planes, so no trains are planes. I follows.", "II says the opposite of I, so it is false.", "So only conclusion I follows."], "All + No gives I directly.", "All + No",
      { given: s("All trains are buses. No buses are planes.", "No trains are planes.", "Some trains are planes.") }),

    q("sy-m1", ask, usual, 1, ["The graduates who are writers may not be doctors, so I can fail.", "“Some graduates are writers” turns round into II.", "So only conclusion II follows."], "All + some proves nothing about doctors and writers. II is a simple turn-round.", "All + Some",
      { given: s("All doctors are graduates. Some graduates are writers.", "Some doctors are writers.", "Some writers are graduates.") }),
    q("sy-m2", ask, usual, 0, ["Some toys are games, and no toys are books, so those games are not books. I follows.", "Every book could still be a game of another kind, so II can fail.", "So only conclusion I follows."], "The games that are toys can’t be books. Nothing limits the books.", "Some + No",
      { given: s("No books are toys. Some toys are games.", "Some games are not books.", "Some books are not games.") }),
    q("sy-m3", ask, usual, 2, ["Lakes are inside rivers, rivers are inside seas, and seas never touch deserts. So no lakes are deserts, and I follows.", "All lakes are seas, so some seas are lakes, and II follows.", "So both conclusions follow."], "Follow the chain from lakes to deserts for I, and turn “all lakes are seas” round for II.", "All + No",
      { given: s("All lakes are rivers. All rivers are seas. No seas are deserts.", "No lakes are deserts.", "Some seas are lakes.") }),
    q("sy-m4", ask, usual, 1, ["Phones that are not cameras could be radios, so I can fail.", "Some phones are cameras, and no cameras are radios, so those phones are not radios. II follows.", "So only conclusion II follows."], "Some + No gives “some are not”, never “no”.", "Some + No",
      { given: s("Some phones are cameras. No cameras are radios.", "No phones are radios.", "Some phones are not radios.") }),
    q("sy-m5", ask, usual, 3, ["Only some rulers are said to be poets. Other poets may not be rulers, so I can fail.", "The rulers who are poets may not be kings, so II can fail.", "So neither conclusion follows."], "Draw a poet outside the rulers and keep the poet-rulers away from the kings. Both conclusions break.", "Try to break it",
      { given: s("All kings are rulers. Some rulers are poets.", "All poets are rulers.", "Some kings are poets.") }),

    q("sy-h1", ask, ["Only conclusion I follows", "Only conclusion II follows", "Either conclusion I or II follows", "Neither conclusion follows"], 2, ["Some + some proves nothing about cups and bowls, so neither conclusion is certain by itself.", "But either at least one cup is a bowl or none is. There is no third case.", "So either conclusion I or II follows."], "“Some are” and “none are”, about the same two groups, with neither certain: one of them must be true.", "Either one or the other",
      { given: s("Some cups are plates. Some plates are bowls.", "Some cups are bowls.", "No cups are bowls.") }),
    q("sy-h2", ask, usual, 1, ["The tiles that are rocks need not be squares, so I can fail.", "Some tiles are stones, and all stones are rocks, so some tiles are rocks. Turned round, that is II.", "So only conclusion II follows."], "Some tiles are stones + all stones are rocks gives II. Squares are only known to be tiles.", "Some + All",
      { given: s("All squares are tiles. Some tiles are stones. All stones are rocks.", "Some squares are rocks.", "Some rocks are tiles.") }),
    q("sy-h3", ask, usual, 2, ["Pilots are engineers, and no pilot is an actor. So some engineers are not actors, and I follows.", "Some engineers are actors, and those actors can’t be pilots. So some actors are not pilots, and II follows.", "So both conclusions follow."], "The pilots prove I. For II, no actor at all is a pilot.", "Some + No",
      { given: s("No actors are pilots. All pilots are engineers. Some engineers are actors.", "Some engineers are not actors.", "Some actors are not pilots.") }),
    q("sy-h4", ask, usual, 1, ["“Only graduates are managers” means all managers are graduates. It does not say that all graduates are managers, so I can fail.", "Some managers are women, and all managers are graduates, so some women are graduates. II follows.", "So only conclusion II follows."], "Rewrite “only” as “all managers are graduates”, and Some + All gives II.", "Only means the reverse",
      { given: s("Only graduates are managers. Some managers are women.", "All graduates are managers.", "Some women are graduates.") }),
    q("sy-h5", ask, usual, 0, ["Nothing stops every desk from being a table, as long as those tables are not chairs. So I is a real possibility.", "Some tables are chairs, and chairs are never desks, so those tables can’t be desks. II is impossible.", "So only conclusion I follows."], "For a possibility, one working picture is enough. The tables that are chairs rule out II.", "Try to break it",
      { given: s("Some tables are chairs. No chairs are desks.", "It is possible that all desks are tables.", "It is possible that all tables are desks.") }),
  ],
};
