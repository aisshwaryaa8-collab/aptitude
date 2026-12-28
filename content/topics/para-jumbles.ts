import type { Topic } from "@/lib/types";
import { q } from "../q";

const order = "What is the best order for these sentences?";
const between = "Sentences 1 and 6 are fixed. What is the best order for the four between them?";
const l = (...lines: string[]) => ({ lines });

export const paraJumbles: Topic = {
  slug: "para-jumbles",
  summary: "Putting mixed-up sentences in order by following the links between them.",
  concept: [
    {
      title: "Find the opener",
      body: ["The first sentence can stand alone. It introduces a person, thing or idea by name. A sentence that begins with he, it, this, however or then usually can’t come first."],
    },
    {
      title: "Follow the links",
      body: ["Words such as **he, it, this, these** and **such** point back to something. The sentence just before must contain what they point to."],
    },
    {
      title: "Look for natural pairs",
      body: ["Question and answer, problem and solution, first and second, cause and result: these pairs sit next to each other. Two sure pairs often settle the whole order."],
    },
    {
      title: "Use time and size",
      body: ["Events usually go forward in time. Explanations usually go from the general point to the detail."],
    },
  ],
  examples: [
    {
      given: l("P: It was still warm when she cut the first slice.", "Q: Anita baked a cake on Sunday morning.", "R: By evening not a crumb was left."),
      question: "Put the sentences in order.",
      steps: ["Q names Anita and the cake, so it opens.", "“It” and “she” in P point back to Q.", "R comes last, because it is evening and the cake is finished."],
      answer: "Q P R",
    },
  ],
  formulas: [
    { name: "Name before pronoun", rule: "“Mrs Rao” comes before “she”, and “a plan” before “the plan”", note: "“A” introduces something new and “the” points back to it." },
    { name: "Turning words", rule: "However, but, yet and instead follow the idea they go against", note: "Find that idea and place it just before." },
    { name: "Result words", rule: "Therefore, so, as a result and this is why follow the cause", note: "They often come near the end." },
  ],
  shortcuts: [
    {
      name: "Use the options",
      how: "Decide on one sure pair or the opener, then cross out every option that breaks it.",
      example: "If R must follow P directly, any option without P R together is wrong.",
      limits: "Use links you are certain of. A weak guess can remove the right answer.",
    },
    {
      name: "Read it once through",
      how: "Before you choose, read the whole order as a paragraph. A wrong join usually sounds sudden.",
      example: "If “it” has nothing to point to, the order is wrong.",
      limits: "Takes a few seconds, but it catches most mistakes.",
    },
  ],
  traps: [
    { mistake: "Starting with a sentence that has “this” or “he” in it.", fix: "Ask what “this” is. If you can’t tell, the sentence is not the opener." },
    { mistake: "Ordering by topic only.", fix: "All the sentences share a topic. It is the small linking words that fix the order." },
    { mistake: "Stopping after the first two sentences.", fix: "Two options often begin in the same way. Check the end as well." },
  ],
  questions: [
    q("pj-e1", order, ["Q P S R", "S Q P R", "Q S P R", "Q S R P"], 2, ["Q names Rohan, so it opens.", "S says that he took a lunch box, and “it” in P points to that box.", "R happens later, on the train."], "S must come just before P, because “it” is the lunch box. Q opens and R closes: Q S P R.", "Name before pronoun",
      { given: l("P: He put it in his bag and ran to the station.", "Q: Rohan woke up late on Monday.", "R: When he opened the bag on the train, he found his sister’s lunch instead of his own.", "S: He grabbed a lunch box from the kitchen table without looking.") }),
    q("pj-e2", order, ["Q P S R", "Q S P R", "P Q S R", "Q P R S"], 0, ["“First” marks Q as the opener, and “finally” puts R at the end.", "P puts the leaves in. S begins “once the leaves have boiled”, so it comes after P."], "First is Q and last is R. The leaves go in before they have boiled, so P comes before S: Q P S R.", "Use time and size",
      { given: l("P: Then add the tea leaves and let the water boil for two minutes.", "Q: First, heat a cup of water in a small pan.", "R: Finally, strain the tea into a cup.", "S: Once the leaves have boiled, pour in some milk and heat it again.") }),
    q("pj-e3", order, ["R P Q S", "P Q R S", "P S R Q", "P R Q S"], 3, ["P is in June. R is two weeks after planting, so it is still about June or July.", "Q is in August and S is in October."], "Follow the calendar: June, two weeks later, August, October. That is P R Q S.", "Use time and size",
      { given: l("P: The farmer planted the seeds in the first week of June.", "Q: By August the plants were as high as his knees.", "R: Two weeks after planting, the first green shoots appeared.", "S: In October he harvested the crop.") }),
    q("pj-e4", order, ["Q R P S", "Q P R S", "P Q R S", "Q P S R"], 1, ["Q introduces Nisha and the wallet.", "In P she calls the number “inside it”. In R the owner answers.", "S happens an hour later."], "Calling comes before answering, and an hour later comes last: Q P R S.", "Follow the links",
      { given: l("P: She called the phone number written inside it.", "Q: Nisha found a wallet on the seat of a bus.", "R: The owner answered at once and thanked her.", "S: An hour later he met her at the bus stop and took it back.") }),
    q("pj-e5", "When these sentences are put in the best order, which one comes last?", ["S", "P", "R", "Q"], 0, ["Q names the phone and praises it. P turns to a weakness.", "R says what the weakness is.", "S begins with the advice that follows from it, marked by “therefore”, so S is last."], "“Therefore” gives the conclusion, so S comes last.", "Result words",
      { given: l("P: However, it has one serious weakness.", "Q: The new phone has an excellent camera and a bright screen.", "R: Its battery lasts barely half a day.", "S: Anyone who travels a lot should therefore look for another model.") }),

    q("pj-m1", order, ["Q S P R", "S Q P R", "S P Q R", "S Q R P"], 1, ["S sets the scene: before printing, a book was rare.", "Q explains why: it was copied by hand.", "P says that printing changed “this”, and R gives the result, falling prices."], "Q explains S, and “changed all this” in P must follow Q. R is the result: S Q P R.", "Follow the links",
      { given: l("P: Printing changed all this by making hundreds of copies from the same set of type.", "Q: Each one was copied by hand, which could take months.", "R: As prices fell, ordinary people could own books for the first time.", "S: Before the age of printing, a book was a rare and costly object.") }),
    q("pj-m2", between, ["S Q P R", "Q P S R", "Q S R P", "Q S P R"], 3, ["Q introduces the letter to a doctor. “Their letter” in S points back to it.", "In P the doctor agrees to one day a week.", "“That one day” in R points back to P."], "Two sure pairs: Q S, joined by the letter, and P R, joined by one day. Q S P R.", "Look for natural pairs",
      { given: l("1: For many years the village had no doctor.", "P: She agreed to come for one day each week.", "Q: In 2019 the villagers wrote to a doctor in the nearest town.", "R: That one day soon became two, because the queue was so long.", "S: Their letter explained that the closest clinic was forty kilometres away.", "6: Today the village has a clinic of its own.") }),
    q("pj-m3", order, ["Q P R S", "R Q P S", "Q R P S", "Q R S P"], 2, ["Q names Kavita and her habit.", "R says that colleagues laughed at “this”.", "P turns with “yet” and tells how the habit helped. “Since then” in S follows that event."], "“This” links R to Q, and “since then” links S to P: Q R P S.", "Turning words",
      { given: l("P: Yet last year the same habit helped her find an error that everyone else had missed.", "Q: Kavita checks every figure in a report three times.", "R: Her colleagues used to laugh at this.", "S: Since then, nobody has laughed.") }),
    q("pj-m4", order, ["R P S Q", "R S Q P", "P R S Q", "R P Q S"], 0, ["R announces two reasons.", "P gives the first and S gives the second, which is cost.", "Q explains the cost, so it follows S."], "Two reasons, the first, the second, then the detail about rent: R P S Q.", "Look for natural pairs",
      { given: l("P: The first is that most of its staff live on the other side of the city.", "Q: Rent in the new area is half of what it was paying before.", "R: There were two reasons why the company moved its office.", "S: The second is cost.") }),
    q("pj-m5", "Three of these sentences make a paragraph. Which one does not belong?", ["P", "S", "Q", "R"], 3, ["P, Q and S describe how bees carry pollen from flower to flower.", "R is about storing honey, which is a different subject."], "The chain is visit, pick up pollen, carry it on. R, about honey, breaks it.", "Follow the links",
      { given: l("P: Bees visit flowers to collect nectar.", "Q: While they do so, pollen sticks to their bodies.", "R: Honey can be stored for a long time without going bad.", "S: They carry this pollen to the next flower, which helps the plant to make seeds.") }),

    q("pj-h1", order, ["Q S P T R", "Q S R P T", "S Q R P T", "Q R S P T"], 1, ["Q sets up two groups. S says what to tell them before they guess.", "R gives the result, and P explains it with “this is because”.", "“It” in T is the brain from P, and “that number” is the starting point."], "Set-up Q S, result R, reason P T. “This is because” must follow the result: Q S R P T.", "Result words",
      { given: l("P: This is because the brain takes the first number it hears as a starting point.", "Q: Ask two groups of people to guess the price of the same watch.", "R: The second group will usually guess much higher.", "S: Before they guess, mention the number 100 to the first group and 10,000 to the second.", "T: It then moves away from that number, but rarely far enough.") }),
    q("pj-h2", between, ["S R Q P", "Q S R P", "S Q R P", "S Q P R"], 2, ["“The assumption” in S points back to sentence 1.", "“That limit” in Q points back to S. “Beyond it” in R follows Q.", "“Therefore” in P gives the result of R."], "Each sentence picks up a word from the one before: assumption, limit, beyond it, therefore. S Q R P.", "Follow the links",
      { given: l("1: Most people assume that a longer working day produces more work.", "P: A factory that adds an extra hour may therefore finish less than before.", "Q: That limit differs from job to job, but every job has one.", "R: Beyond it, tired workers make mistakes that others must spend time putting right.", "S: Up to a certain limit, the assumption is correct.", "6: The clock, in short, is a poor measure of output.") }),
    q("pj-h3", order, ["Q P S R T", "Q R T S P", "P S Q R T", "Q P R S T"], 0, ["Q announces two kinds of lie. P gives the first and S explains it.", "R gives the second, and “that exaggeration” in T points back to it."], "First with its reason, P S, then second with its reason, R T. Q opens: Q P S R T.", "Look for natural pairs",
      { given: l("P: The first is that it must leave things out.", "Q: Every map tells two kinds of lie, and both are useful.", "R: The second is that it must exaggerate, drawing a road far wider than it really is.", "S: A map that showed everything would be as large as the land itself.", "T: Without that exaggeration, the road would be too thin to see.") }),
    q("pj-h4", "Where does this sentence fit best? “By May, though, the complaints had stopped.”", ["Before sentence 1", "After sentence 1", "After sentence 2", "After sentence 3"], 3, ["“The complaints” must already have been mentioned, and that happens in sentence 3.", "Sentence 4 gives the reason why they stopped.", "So it goes after sentence 3."], "Complaints first appear in sentence 3, so it can only go after that.", "Turning words",
      { given: l("1: The old bridge was closed for repair in March.", "2: All the traffic moved to a narrow road through the market.", "3: Shopkeepers there complained about the noise and dust.", "4: The reason was simple: drivers stuck in the traffic had begun to stop and shop.") }),
    q("pj-h5", order, ["R P S T Q", "P R S T Q", "P S R T Q", "P R T Q S"], 1, ["P introduces the critics and the plan. R gives their view.", "S says what “they” had missed, and T shows it happening with “and move they did”.", "Q jumps ten years ahead and closes with the same critics."], "S and T are joined by “move”. “The same critics” ten years later must end it: P R S T Q.", "Name before pronoun",
      { given: l("P: Critics called the plan for the new metro line wasteful when it was announced.", "Q: Ten years later, the same critics travel on it every day.", "R: A line through half-empty suburbs, they said, would serve nobody.", "S: What they had missed was that people move to where the trains are.", "T: And move they did: within a few years the suburbs were full.") }),
  ],
};
