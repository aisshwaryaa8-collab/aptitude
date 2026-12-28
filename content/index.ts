import type { Topic } from "@/lib/types";
import { profitLossDiscount } from "./topics/profit-loss-discount";
import { ratioPartnership } from "./topics/ratio-partnership";
import { averagesMixturesAges } from "./topics/averages-mixtures-ages";
import { timeWork } from "./topics/time-work";
import { speedTimeDistance } from "./topics/speed-time-distance";
import { interest } from "./topics/interest";
import { numberSystem } from "./topics/number-system";
import { permutationsCombinations } from "./topics/permutations-combinations";
import { probability } from "./topics/probability";
import { dataInterpretation } from "./topics/data-interpretation";
import { series } from "./topics/series";
import { codingDecoding } from "./topics/coding-decoding";
import { bloodRelations } from "./topics/blood-relations";
import { directionSense } from "./topics/direction-sense";
import { seatingArrangement } from "./topics/seating-arrangement";
import { syllogisms } from "./topics/syllogisms";
import { dataSufficiency } from "./topics/data-sufficiency";
import { pseudocodeLoops } from "./topics/pseudocode-loops";
import { pseudocodeFunctions } from "./topics/pseudocode-functions";
import { readingComprehension } from "./topics/reading-comprehension";
import { errorSpotting } from "./topics/error-spotting";
import { vocabulary } from "./topics/vocabulary";
import { paraJumbles } from "./topics/para-jumbles";
import { percentages } from "./topics/percentages";

export type SectionId = "quantitative" | "logical" | "verbal" | "pseudocode";

export type TopicEntry = {
  slug: string;
  title: string;
  /** Other words people may search for. */
  aliases: string[];
  topic: Topic;
};

export type Section = {
  id: SectionId;
  title: string;
  /** Other words people may search for. */
  aliases: string[];
  topics: TopicEntry[];
};

const t = (slug: string, title: string, aliases: string[], topic: Topic): TopicEntry => ({
  slug,
  title,
  aliases,
  topic,
});

export const sections: Section[] = [
  {
    id: "quantitative",
    title: "Quantitative",
    aliases: ["maths", "mathematics", "quants", "numerical"],
    topics: [
      t("percentages", "Percentages", ["percent", "per cent", "percentage change"], percentages),
      t("profit-loss-discount", "Profit, Loss & Discount", ["p&l", "marked price", "cost price"], profitLossDiscount),
      t("ratio-partnership", "Ratio & Partnership", ["proportion"], ratioPartnership),
      t("averages-mixtures-ages", "Averages, Mixtures & Ages", ["alligation", "mean", "problems on ages"], averagesMixturesAges),
      t("time-work", "Time & Work", ["pipes and cisterns", "efficiency"], timeWork),
      t("speed-time-distance", "Speed, Time & Distance", ["trains", "boats and streams"], speedTimeDistance),
      t("interest", "Simple & Compound Interest", ["si", "ci"], interest),
      t("number-system", "Number System", ["hcf", "lcm", "remainders", "divisibility"], numberSystem),
      t("permutations-combinations", "Permutations & Combinations", ["p&c", "counting"], permutationsCombinations),
      t("probability", "Probability", ["dice", "cards", "coins"], probability),
      t("data-interpretation", "Data Interpretation", ["di", "charts", "tables", "graphs"], dataInterpretation),
    ],
  },
  {
    id: "logical",
    title: "Logical Reasoning",
    aliases: ["logic"],
    topics: [
      t("series", "Number & Letter Series", ["sequence", "missing number"], series),
      t("coding-decoding", "Coding-Decoding", ["cipher"], codingDecoding),
      t("blood-relations", "Blood Relations", ["family tree"], bloodRelations),
      t("direction-sense", "Direction Sense", ["north south east west"], directionSense),
      t("seating-arrangement", "Seating Arrangement", ["circular", "linear", "puzzles"], seatingArrangement),
      t("syllogisms", "Syllogisms & Conclusions", ["statements"], syllogisms),
      t("data-sufficiency", "Data Sufficiency", ["ds"], dataSufficiency),
    ],
  },
  {
    id: "verbal",
    title: "Verbal",
    aliases: ["english"],
    topics: [
      t("reading-comprehension", "Reading Comprehension", ["rc", "passage"], readingComprehension),
      t("error-spotting", "Error Spotting & Correction", ["grammar", "sentence correction"], errorSpotting),
      t("vocabulary", "Vocabulary & Sentence Completion", ["synonyms", "antonyms", "fill in the blanks"], vocabulary),
      t("para-jumbles", "Para Jumbles", ["sentence rearrangement"], paraJumbles),
    ],
  },
  {
    id: "pseudocode",
    title: "Pseudocode",
    aliases: ["programming", "coding"],
    topics: [
      t("pseudocode-loops", "Operators, Conditions & Loops", ["output tracing", "bitwise"], pseudocodeLoops),
      t("pseudocode-functions", "Functions, Recursion & Arrays", ["recursion"], pseudocodeFunctions),
    ],
  },
];

export const allTopics = sections.flatMap((s) => s.topics.map((topic) => ({ ...topic, section: s })));

export const findTopic = (slug: string) => allTopics.find((e) => e.slug === slug);
