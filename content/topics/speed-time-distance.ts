import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const speedTimeDistance: Topic = {
  slug: "speed-time-distance",
  summary: "Journeys, trains, boats and races, all built on one relation between speed, time and distance.",
  concept: [
    {
      title: "Keep the units together",
      body: [r`**Distance = speed × time**. If the speed is in km/h, time must be in hours. To go from km/h to m/s multiply by $\frac{5}{18}$; to go back multiply by $\frac{18}{5}$.`],
    },
    {
      title: "Relative speed",
      body: ["Two things moving towards each other close the gap at the **sum** of their speeds. Moving the same way, the faster one gains at the **difference**."],
    },
    {
      title: "Trains cover their own length",
      body: ["To pass a pole or a person, a train travels its own length. To pass a platform, bridge or another train, it travels both lengths added together."],
    },
    {
      title: "Boats and streams",
      body: ["Downstream speed is boat plus stream. Upstream speed is boat minus stream."],
    },
  ],
  examples: [
    {
      question: "A train 200 m long runs at 90 km/h. How long does it take to cross a 300 m bridge?",
      steps: [
        r`Speed: $90 \times \frac{5}{18} = 25$ m/s.`,
        r`Distance: $200 + 300 = 500$ m.`,
        r`Time: $500 \div 25 = 20$ seconds.`,
      ],
      answer: "20 seconds",
    },
  ],
  formulas: [
    { name: "Unit change", tex: r`1 \text{ km/h} = \frac{5}{18} \text{ m/s}`, note: "72 km/h is 20 m/s, a handy one to remember." },
    { name: "Boat speed in still water", tex: r`\frac{\text{down} + \text{up}}{2}`, note: "Average of downstream and upstream speeds." },
    { name: "Speed of the stream", tex: r`\frac{\text{down} - \text{up}}{2}`, note: "Half the difference of the two speeds." },
    { name: "After two trains meet", tex: r`\frac{S_1}{S_2} = \sqrt{\frac{t_2}{t_1}}`, note: "The t values are the times each takes after meeting." },
  ],
  shortcuts: [
    {
      name: "Same distance, inverse ratio",
      how: "Over the same distance, speeds and times are in opposite ratios.",
      example: r`At $\frac{4}{5}$ of the usual speed, time becomes $\frac{5}{4}$ of the usual. If that is 10 minutes late, the usual time is $10 \times 4 = 40$ minutes.`,
      limits: "Only when the distance is the same in both cases.",
    },
    {
      name: "Two speeds, early and late",
      how: r`Distance $= \frac{ab}{b - a} \times$ the gap between the two arrival times, in hours.`,
      example: r`At 30 and 40 km/h with a gap of half an hour: $\frac{30 \times 40}{10} \times \frac{1}{2} = 60$ km.`,
      limits: "Add the minutes if one arrival is late and one is early. Subtract if both are late or both early.",
    },
  ],
  traps: [
    { mistake: "Mixing metres and km/h.", fix: r`Change the speed first. $54$ km/h is $54 \times \frac{5}{18} = 15$ m/s.` },
    { mistake: "Using only the train’s length for a platform.", fix: "The front enters at one end and the back leaves at the other, so add the platform’s length." },
    { mistake: "Adding speeds for things moving the same way.", fix: "The same direction means subtract. Opposite directions means add." },
  ],
  questions: [
    q("st-e1", "What is 54 km/h in metres per second?", ["12 m/s", "15 m/s", "18 m/s", "194.4 m/s"], 1,
      [r`Multiply by $\frac{5}{18}$: $54 \times \frac{5}{18} = 15$ m/s.`],
      r`$54 \div 18 = 3$, and $3 \times 5 = 15$ m/s.`, "Unit change", { trap: [3, "194.4 m/s multiplies by 18/5, which is for going the other way."] }),
    q("st-e2", "A train 180 m long runs at 72 km/h. How long does it take to pass a pole?", ["9 seconds", "2.5 seconds", "10 seconds", "12 seconds"], 0,
      [r`Speed: $72 \times \frac{5}{18} = 20$ m/s.`, r`It travels its own length: $180 \div 20 = 9$ seconds.`],
      r`$72$ km/h is $20$ m/s, and $180 \div 20 = 9$ seconds.`, "Trains cover their own length", { trap: [1, "2.5 seconds divides metres by km/h."] }),
    q("st-e3", "A car covers 240 km in 4 hours. At the same speed, how long does it take to cover 330 km?", ["5 hours", "6 hours", "5.5 hours", "4.5 hours"], 2,
      [r`Speed: $240 \div 4 = 60$ km/h.`, r`Time: $330 \div 60 = 5.5$ hours.`],
      r`The extra $90$ km at $60$ km/h takes $1.5$ hours, and $4 + 1.5 = 5.5$.`, "Keep the units together"),
    q("st-e4", "A boat moves at 12 km/h in still water and the stream flows at 3 km/h. How long does the boat take to go 45 km downstream?", ["5 hours", "3.75 hours", "4 hours", "3 hours"], 3,
      [r`Downstream speed: $12 + 3 = 15$ km/h.`, r`Time: $45 \div 15 = 3$ hours.`],
      r`$\frac{45}{12 + 3} = 3$ hours.`, "Boats and streams", { trap: [0, "5 hours is the time to go upstream, at 9 km/h."] }),
    q("st-e5", "A person walks at 5 km/h for 36 minutes. How far do they walk?", ["2.5 km", "3 km", "3.6 km", "1.8 km"], 1,
      [r`36 minutes is $\frac{36}{60} = 0.6$ hours.`, r`Distance: $5 \times 0.6 = 3$ km.`],
      r`5 km/h is 1 km every 12 minutes, and $36 \div 12 = 3$ km.`, "Keep the units together"),

    q("st-m1", "A train 150 m long runs at 54 km/h. How long does it take to cross a platform 300 m long?", ["10 seconds", "20 seconds", "30 seconds", "25 seconds"], 2,
      [r`Speed: $54 \times \frac{5}{18} = 15$ m/s.`, r`Distance: $150 + 300 = 450$ m.`, r`Time: $450 \div 15 = 30$ seconds.`],
      r`The train’s length takes 10 seconds and the platform 20: $10 + 20 = 30$.`, "Trains cover their own length", { trap: [1, "20 seconds counts only the platform and leaves out the train’s own length."] }),
    q("st-m2", "Two trains 120 m and 180 m long run towards each other at 50 km/h and 40 km/h. How long do they take to pass each other completely?", ["12 seconds", "10 seconds", "15 seconds", "108 seconds"], 0,
      [r`Relative speed: $50 + 40 = 90$ km/h, and $90 \times \frac{5}{18} = 25$ m/s.`, r`Distance: $120 + 180 = 300$ m.`, r`Time: $300 \div 25 = 12$ seconds.`],
      r`$90$ km/h is $25$ m/s, and $300 \div 25 = 12$ seconds.`, "Relative speed", { trap: [3, "108 seconds uses the difference of the speeds, which is for the same direction."] }),
    q("st-m3", "A boat goes 24 km downstream in 2 hours and returns in 3 hours. How fast is the stream?", ["4 km/h", "10 km/h", "3 km/h", "2 km/h"], 3,
      [r`Downstream: $24 \div 2 = 12$ km/h. Upstream: $24 \div 3 = 8$ km/h.`, r`Stream: $\frac{12 - 8}{2} = 2$ km/h.`],
      r`Half the gap between $12$ and $8$ is $2$ km/h.`, "Speed of the stream", { trap: [0, "4 km/h forgets to halve the difference."] }),
    q("st-m4", r`Walking at $\frac{3}{4}$ of the usual speed makes a person 20 minutes late. What is the usual time for the walk?`, ["80 minutes", "60 minutes", "45 minutes", "40 minutes"], 1,
      [r`Time becomes $\frac{4}{3}$ of the usual time.`, r`The extra $\frac{1}{3}$ is 20 minutes, so the usual time is $20 \times 3 = 60$ minutes.`],
      r`Times are $3 : 4$. One part is 20 minutes, so the usual 3 parts are $20 \times 3 = 60$.`, "Same distance, inverse ratio", { trap: [0, "80 minutes is the slower journey."] }),
    q("st-m5", "A thief is 200 m ahead of a police officer. The thief runs at 8 km/h and the officer at 10 km/h. How far does the thief run before being caught?", ["1,000 m", "600 m", "800 m", "400 m"], 2,
      [r`The officer gains $10 - 8 = 2$ km/h.`, r`Closing $0.2$ km takes $0.2 \div 2 = 0.1$ hours.`, r`The thief runs $8 \times 0.1 = 0.8$ km, which is $800$ m.`],
      r`The gap closes by 2 for every 8 the thief runs: $200 \times \frac{8}{2} = 800$ m.`, "Relative speed", { trap: [0, "1,000 m is the distance the officer runs."] }),

    q("st-h1", "A train passes a person standing on a platform in 10 seconds and the whole 160 m platform in 18 seconds. How long is the train?", ["160 m", "180 m", "240 m", "200 m"], 3,
      [r`The extra 8 seconds are spent covering the platform, so the speed is $160 \div 8 = 20$ m/s.`, r`In 10 seconds the train covers its own length: $20 \times 10 = 200$ m.`],
      r`$160 \times \frac{10}{8} = 200$ m.`, "Trains cover their own length"),
    q("st-h2", "Two trains start at the same time from two cities and travel towards each other. After meeting, the first takes 9 hours and the second 16 hours to finish. If the first runs at 48 km/h, how fast is the second?", ["27 km/h", "36 km/h", "40 km/h", "64 km/h"], 1,
      [r`The speeds are in the ratio $\sqrt{16} : \sqrt{9}$, which is $4 : 3$.`, r`Second train: $48 \times \frac{3}{4} = 36$ km/h.`],
      r`$48 \div 4 = 12$, and $12 \times 3 = 36$ km/h.`, "After two trains meet", { trap: [0, "27 km/h uses 9 : 16 without taking square roots."] }),
    q("st-h3", "A boat takes 10 hours to go 30 km upstream and 44 km downstream. It takes 13 hours to go 40 km upstream and 55 km downstream. What is its speed in still water?", ["8 km/h", "5 km/h", "11 km/h", "3 km/h"], 0,
      [r`Let $u$ and $d$ be the hours for 1 km up and down: $30u + 44d = 10$ and $40u + 55d = 13$.`, r`Four times the first minus three times the second: $176d - 165d = 40 - 39$, so $d = \frac{1}{11}$ and downstream is 11 km/h.`, r`Then $30u = 10 - 4 = 6$, so upstream is 5 km/h.`, r`Still water: $\frac{11 + 5}{2} = 8$ km/h.`],
      r`Look for speeds that divide neatly: $\frac{30}{5} + \frac{44}{11} = 10$ and $\frac{40}{5} + \frac{55}{11} = 13$. The average of $5$ and $11$ is 8 km/h.`, "Boat speed in still water", { trap: [2, "11 km/h is the downstream speed."] }),
    q("st-h4", "Driving at 40 km/h, Meera reaches the office 10 minutes late. At 50 km/h she is 5 minutes early. How far away is the office?", ["40 km", "45 km", "50 km", "60 km"], 2,
      [r`The two journeys differ by $10 + 5 = 15$ minutes, or $\frac{1}{4}$ hour.`, r`$\frac{x}{40} - \frac{x}{50} = \frac{x}{200}$, and this equals $\frac{1}{4}$.`, r`So $x = 200 \div 4 = 50$ km.`],
      r`$\frac{40 \times 50}{10} \times \frac{1}{4} = 50$ km.`, "Two speeds, early and late"),
    q("st-h5", "Two runners start together from the same point on a 600 m circular track and run in the same direction at 5 m/s and 3 m/s. After how long are they first together again at the starting point?", ["300 seconds", "600 seconds", "200 seconds", "900 seconds"], 1,
      [r`One lap takes $600 \div 5 = 120$ seconds and $600 \div 3 = 200$ seconds.`, r`They are both at the start after a common multiple of 120 and 200.`, r`The LCM is 600 seconds.`],
      r`$120 = 40 \times 3$ and $200 = 40 \times 5$, so the LCM is $40 \times 15 = 600$ seconds.`, "Relative speed", { trap: [0, "300 seconds is when they first meet anywhere on the track, which is not at the start."] }),
  ],
};
