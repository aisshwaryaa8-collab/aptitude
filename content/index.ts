import type { Topic } from "@/lib/types";
import { percentages } from "./topics/percentages";

export type SectionId = "quantitative" | "logical" | "verbal" | "pseudocode";

export type TopicEntry = {
  slug: string;
  title: string;
  /** Other words people may search for. */
  aliases: string[];
  /** Present once the topic is written and verified. */
  topic?: Topic;
};

export type Section = {
  id: SectionId;
  title: string;
  /** Other words people may search for. */
  aliases: string[];
  topics: TopicEntry[];
};

const t = (slug: string, title: string, aliases: string[] = [], topic?: Topic): TopicEntry => ({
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
      t("profit-loss-discount", "Profit, Loss & Discount", ["p&l", "marked price", "cost price"]),
      t("ratio-partnership", "Ratio & Partnership", ["proportion"]),
      t("averages-mixtures-ages", "Averages, Mixtures & Ages", ["alligation", "mean", "problems on ages"]),
      t("time-work", "Time & Work", ["pipes and cisterns", "efficiency"]),
      t("speed-time-distance", "Speed, Time & Distance", ["trains", "boats and streams"]),
      t("interest", "Simple & Compound Interest", ["si", "ci"]),
      t("number-system", "Number System", ["hcf", "lcm", "remainders", "divisibility"]),
      t("permutations-combinations", "Permutations & Combinations", ["p&c", "counting"]),
      t("probability", "Probability", ["dice", "cards", "coins"]),
      t("data-interpretation", "Data Interpretation", ["di", "charts", "tables", "graphs"]),
    ],
  },
  {
    id: "logical",
    title: "Logical Reasoning",
    aliases: ["logic"],
    topics: [
      t("series", "Number & Letter Series", ["sequence", "missing number"]),
      t("coding-decoding", "Coding-Decoding", ["cipher"]),
      t("blood-relations", "Blood Relations", ["family tree"]),
      t("direction-sense", "Direction Sense", ["north south east west"]),
      t("seating-arrangement", "Seating Arrangement", ["circular", "linear", "puzzles"]),
      t("syllogisms", "Syllogisms & Conclusions", ["statements"]),
      t("data-sufficiency", "Data Sufficiency", ["ds"]),
    ],
  },
  {
    id: "verbal",
    title: "Verbal",
    aliases: ["english"],
    topics: [
      t("reading-comprehension", "Reading Comprehension", ["rc", "passage"]),
      t("error-spotting", "Error Spotting & Correction", ["grammar", "sentence correction"]),
      t("vocabulary", "Vocabulary & Sentence Completion", ["synonyms", "antonyms", "fill in the blanks"]),
      t("para-jumbles", "Para Jumbles", ["sentence rearrangement"]),
    ],
  },
  {
    id: "pseudocode",
    title: "Pseudocode",
    aliases: ["programming", "coding"],
    topics: [
      t("pseudocode-loops", "Operators, Conditions & Loops", ["output tracing", "bitwise"]),
      t("pseudocode-functions", "Functions, Recursion & Arrays", ["recursion"]),
    ],
  },
];

export const allTopics = sections.flatMap((s) => s.topics.map((topic) => ({ ...topic, section: s })));

export const readyTopics = allTopics.filter(
  (e): e is typeof e & { topic: Topic } => e.topic !== undefined,
);

export const findTopic = (slug: string) => readyTopics.find((e) => e.slug === slug);
