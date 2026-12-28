import type { Topic } from "@/lib/types";
import { q } from "../q";

const r = String.raw;

export const directionSense: Topic = {
  slug: "direction-sense",
  summary: "Following turns and distances on a small sketch to find where someone ends up.",
  concept: [
    {
      title: "Turns depend on where you face",
      body: ["Right means clockwise: north, east, south, west. Left means anticlockwise. Always turn from the direction you are **facing**, not from north."],
    },
    {
      title: "Add up each direction",
      body: ["Keep two totals: north minus south, and east minus west. The order of the walks doesn’t matter for the final position."],
    },
    {
      title: "Straight-line distance",
      body: [r`If someone ends up $a$ km north and $b$ km east of the start, the shortest distance back is $\sqrt{a^2 + b^2}$.`],
    },
    {
      title: "Sun and shadows",
      body: ["The sun rises in the east, so morning shadows fall to the **west**. In the evening they fall to the east."],
    },
  ],
  examples: [
    {
      question: "Tara walks 6 km north, turns right and walks 8 km. How far is she from the start?",
      steps: ["She is 6 km north and 8 km east of the start.", r`$6^2 + 8^2 = 100$, and the square root of 100 is 10.`],
      answer: "10 km",
    },
  ],
  formulas: [
    { name: "Shortest distance", tex: r`\sqrt{a^2 + b^2}`, note: "a is the north–south total and b the east–west total." },
    { name: "Clockwise order", rule: "North, north-east, east, south-east, south, south-west, west, north-west", note: "Each step is 45°." },
    { name: "Opposite view", rule: "If A is north-west of B, then B is south-east of A", note: "Turn both parts round." },
  ],
  shortcuts: [
    {
      name: "Know the triples",
      how: "Most questions use 3-4-5, 5-12-13, 8-15-17 or a multiple of one of these.",
      example: r`9 and 12 are 3 times 3 and 4, so the distance is $3 \times 5 = 15$.`,
      limits: "Only for right-angled turns.",
    },
    {
      name: "Cancel turns",
      how: "One left and one right cancel out. Two rights or two lefts make you face backwards.",
      example: "Right, left, right is the same as one right turn.",
      limits: "For the final direction only. You still need each step to find the distance.",
    },
  ],
  traps: [
    { mistake: "Turning left as if you still face north.", fix: "Facing south, your left is east. Turn the page if it helps." },
    { mistake: "Adding all the distances walked.", fix: "The question usually asks how far from the start, which is a straight line." },
    { mistake: "Giving the direction the wrong way round.", fix: "“Where is A from B?” means stand at B and look towards A." },
  ],
  questions: [
    q("ds-e1", "Amit walks 3 km north and then 4 km east. How far is he from where he started?", ["7 km", "5 km", "1 km", "6 km"], 1,
      [r`The two walks make a right angle.`, r`$3^2 + 4^2 = 25$, and the square root of 25 is 5. He is 5 km away.`], "3 and 4 go with 5 in the 3-4-5 triangle.", "Straight-line distance", { trap: [0, "7 km is how far he walked, not how far he is from the start."] }),
    q("ds-e2", "Sana faces north. She turns right, then right again, then left. Which direction does she face now?", ["North", "South", "East", "West"], 2,
      ["North, right turn: east. Right again: south.", "Facing south, a left turn is east."], "One right and the left cancel, which leaves a single right turn: east.", "Turns depend on where you face"),
    q("ds-e3", "A man facing north turns 135° clockwise. Which direction does he face now?", ["South-east", "South-west", "North-east", "East"], 0,
      ["90° clockwise from north is east.", "Another 45° is south-east."], "Three steps of 45°: north-east, east, south-east.", "Clockwise order", { trap: [1, "South-west comes from turning anticlockwise."] }),
    q("ds-e4", "Meena walks 10 m south, then turns left and walks 6 m. Which direction is she facing?", ["West", "South", "North", "East"], 3,
      ["She is facing south.", "The left of someone facing south is east."], "Going south, left is east.", "Turns depend on where you face", { trap: [0, "West is on her right when she faces south."] }),
    q("ds-e5", "Farhan walks 6 km north and then 6 km west. In which direction is he from his starting point?", ["North-east", "North-west", "South-east", "South-west"], 1,
      ["He is 6 km north and 6 km west of the start.", "Equal amounts north and west put him north-west."], "North plus west is north-west.", "Add up each direction", { trap: [2, "South-east is where the start is from him."] }),

    q("ds-m1", "Priya walks 10 m north, turns right and walks 5 m, turns right and walks 10 m, then turns left and walks 5 m. Where is she from her starting point?", ["10 m east", "20 m north", "10 m west", "30 m east"], 0,
      ["She goes 10 m north, 5 m east, 10 m south and 5 m east.", "North and south cancel.", "She is 10 m east of the start."], "The two 10 m walks cancel and the two 5 m walks add up: 10 m east.", "Add up each direction"),
    q("ds-m2", "Just after sunrise, Ravi’s shadow falls exactly to his left. Which direction is he facing?", ["South", "East", "West", "North"], 3,
      ["In the morning, shadows fall to the west.", "West is on his left, so he faces north."], "West on the left means north ahead.", "Sun and shadows", { trap: [0, "South would put west on his right."] }),
    q("ds-m3", "A’s house is 2 km north of B’s. C’s house is 2 km east of B’s. In which direction is A’s house from C’s?", ["South-east", "North-east", "North-west", "South-west"], 2,
      ["Stand at C. B is 2 km to the west, and A is 2 km north of B.", "So A is north-west of C."], "From C go west and north: north-west.", "Opposite view", { trap: [0, "South-east is C’s direction from A."] }),
    q("ds-m4", "Kabir walks 9 km south, turns left and walks 5 km, then turns left again and walks 21 km. How far is he from the start?", ["13 km", "35 km", "17 km", "12 km"], 0,
      [r`He goes 9 km south, 5 km east and 21 km north, so he is $21 - 9 = 12$ km north and 5 km east.`, r`$12^2 + 5^2 = 169$, and the square root of 169 is 13. He is 13 km away.`], "12 and 5 go with 13.", "Know the triples", { trap: [1, "35 km is the total distance walked."] }),
    q("ds-m5", "A clock lies flat so that at 6:00 its hour hand points north. Which direction does its minute hand point at 9:15?", ["East", "West", "North", "South"], 1,
      ["The 6 on the dial points north, so the 12 points south.", "At 9:15 the minute hand is on the 3, a quarter turn clockwise from the 12.", "A quarter turn clockwise from south is west."], "The dial is upside down, so the 3 points west instead of east.", "Turns depend on where you face", { trap: [0, "East is where the 3 points when the 12 is at the north."] }),

    q("ds-h1", "On a wrongly printed map, south-east is marked as north and north-east is marked as west. What is west marked as?", ["North-east", "South-west", "South-east", "South"], 2,
      ["South-east to north is a turn of 135° anticlockwise. North-east to west is also 135° anticlockwise.", "Turn west by 135° anticlockwise: south-west, south, south-east.", "West is marked as south-east."], "Move every direction three 45° steps anticlockwise. West goes to south-east.", "Clockwise order", { trap: [0, "North-east turns clockwise instead."] }),
    q("ds-h2", "Isha walks 20 m north, turns right and walks 30 m, turns right and walks 35 m, turns left and walks 15 m, then turns left and walks 15 m. Where is she from her starting point?", ["45 m east", "15 m east", "45 m west", "30 m north"], 0,
      ["She goes 20 m north, 30 m east, 35 m south, 15 m east and 15 m north.", r`North and south: $20 - 35 + 15 = 0$. East: $30 + 15 = 45$.`, "She is 45 m east of the start."], r`North total equals south total, so only east is left: $30 + 15 = 45$ m.`, "Add up each direction"),
    q("ds-h3", "Two cyclists start from the same point. One goes 5 km north and then 9 km east. The other goes 3 km south and then 6 km west. How far apart are they?", ["15 km", "23 km", "8 km", "17 km"], 3,
      [r`North–south gap: $5 + 3 = 8$ km. East–west gap: $9 + 6 = 15$ km.`, r`$8^2 + 15^2 = 289$, and the square root of 289 is 17. They are 17 km apart.`], "8 and 15 go with 17.", "Know the triples", { trap: [1, "23 km adds all four distances."] }),
    q("ds-h4", "A man faces north-west. He turns 90° clockwise, then 180° anticlockwise, then another 90° in the same direction as his last turn. Which way does he face now?", ["North-west", "South-east", "South-west", "North-east"], 1,
      ["North-west turned 90° clockwise is north-east.", "180° from north-east is south-west.", "90° anticlockwise from south-west is south-east."], "In total: 90° clockwise and 270° anticlockwise, which is a half turn. The opposite of north-west is south-east.", "Cancel turns", { trap: [0, "North-west turns clockwise at the end instead of anticlockwise."] }),
    q("ds-h5", "Leela leaves home and walks 4 km east, 15 km south, 12 km west and then 9 km north. What is the shortest distance back home?", ["14 km", "40 km", "10 km", "8 km"], 2,
      [r`East–west: $12 - 4 = 8$ km west. North–south: $15 - 9 = 6$ km south.`, r`$8^2 + 6^2 = 100$, and the square root of 100 is 10. Home is 10 km away.`], "6 and 8 are double 3 and 4, so the distance is double 5: 10 km.", "Know the triples", { trap: [0, "14 km adds 8 and 6 instead of using the straight line."] }),
  ],
};
