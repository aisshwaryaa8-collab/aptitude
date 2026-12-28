import type { DraftTopic } from "../src/lib/ai/check";

const levels = ["easy", "medium", "hard"] as const;

/** A well-formed AI topic: the clock-angle question i has the answer 30 x i degrees. */
export const fakeDraft = (title = "Clocks"): DraftTopic => ({
  suitable: true,
  title,
  summary: "Angles between the hands and when they meet.",
  concept: [{ title: "How the hands move", body: ["The hour hand moves $30$ degrees an hour, since $360 \\div 12 = 30$."] }],
  example: { question: "What is the angle at 4 o’clock?", steps: ["Multiply: $4 \\times 30 = 120$."], answer: "120 degrees" },
  formulas: [{ name: "Angle at a time", tex: "\\left|30h - \\frac{11}{2}m\\right|", note: "h is the hour and m the minutes." }],
  shortcuts: [{ name: "On the hour", how: "Multiply the hour by $30$.", example: "At 3, $3 \\times 30 = 90$.", limits: "Only when the minutes are zero." }],
  traps: [{ mistake: "Keeping the hour hand still", fix: "It moves half a degree each minute." }],
  questions: Array.from({ length: 15 }, (_, i) => {
    const h = (i % 5) + 1;
    return {
      level: levels[Math.floor(i / 5)],
      text: `Paper ${i + 1}: how many degrees does the hour hand turn in $${h}$ hours?`,
      options: [`${h * 30}`, `${h * 30 + 5}`, `${h * 30 + 15}`, `${h * 6}`],
      answer: "A" as const,
      steps: [`It turns $30$ degrees an hour, so $${h} \\times 30 = ${h * 30}$.`],
      fastest: `$${h} \\times 30 = ${h * 30}$.`,
      trap: { option: "D" as const, text: "That is the minute hand’s speed." },
      lesson: "On the hour",
    };
  }),
});
