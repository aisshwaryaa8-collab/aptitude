# Aptitude

https://github.com/user-attachments/assets/aec21863-4246-4ef4-a7bb-d62926b86a84

A practice site for the aptitude rounds in Indian fresher placement tests. Read a short lesson, practise at three levels, and see where you are slow or often wrong.

It has 24 built-in topics with 15 questions each (5 easy, 5 medium, 5 hard):

| Section | Topics |
|---|---|
| Quantitative | 11, from percentages to data interpretation |
| Logical Reasoning | 7, including seating arrangement, syllogisms and data sufficiency |
| Verbal | 4: reading comprehension, error spotting, vocabulary, para jumbles |
| Pseudocode | 2: loops and conditions, functions and arrays |

No question is claimed to come from any company's test.

## Features

**Learn and practise**
- Each topic has a lesson with a worked example, formulas or key rules, shortcuts and common traps.
- Answers are checked straight away, with the steps and the fastest method.
- A timer counts against a target for each level. It never locks a question, and you can hide it.
- A score card shows accuracy, average time and every solution.
- Search finds topics by name or related words.
- Light and dark mode, phone and desktop layouts, and keyboard shortcuts for answering.

**Progress**
- See accuracy and speed by topic, weak areas, and a retry list of questions you missed or skipped.
- Progress is saved in your browser, with no login. It doesn't sync between devices, but you can export it to a file and import it elsewhere.

**AI (optional)**
- **Solve my question:** paste a question and two Gemini models solve it separately. If they disagree, both answers are shown. If the second check can't run, the answer is marked as not double-checked.
- **Make a topic:** if a topic is missing, AI writes a short lesson and up to 15 questions. A second model answers each question, and only those where both agree are kept. Finished topics are shared with everyone using the site.
- AI content is labelled "AI-generated". Two models agreeing makes a mistake less likely, not impossible.
- Daily limits protect the site's key. Visitors can use their own Gemini key instead: it is kept in their browser and sent with each AI request, and the server doesn't store or log it.

## How answers are checked

`npm run verify` runs before every production build and stops it if a check fails.

- **Quantitative and Logical:** separate code works out each answer again and compares it with the stored one.
- **Pseudocode:** the code shown in each question is run by a small interpreter.
- **Verbal:** code can't prove these. A Gemini model answered each question without seeing the stored answer, and had to agree. The build checks that every question still matches its reviewed wording.

## Tech stack

- [Next.js](https://nextjs.org) (App Router), React and TypeScript
- Tailwind CSS
- KaTeX for maths, rendered on the server
- Neon Postgres for AI topics and daily limits
- Google Gemini API for the AI features
- Zod for checking AI replies

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/aisshwaryaa8-collab/aptitude.git
cd aptitude
npm install
npm run dev
```

Then open http://localhost:3000. The built-in topics, practice and progress work without any environment variables.

To turn on the AI features, copy `.env.example` to `.env.local`, fill in `GEMINI_API_KEY` and `DATABASE_URL`, and restart. The database tables are created on first use.

For a production build:

```bash
npm run build
npm start
```

## Environment variables

Never commit `.env.local`.

| Name | Needed for | If left blank |
|---|---|---|
| `GEMINI_API_KEY` | AI features on the site's own key | Visitors need their own key |
| `DATABASE_URL` | AI topics, and daily limits on the site's key | Making topics and using the site's key are off |
| `AI_DAILY_PER_VISITOR` | AI requests a day for one visitor | 5 |
| `AI_DAILY_PER_NETWORK` | AI requests a day for one network | 30 |
| `AI_DAILY_SITE` | AI requests a day for the whole site | 40 |
| `AI_MODEL_WRITE` | Model that writes answers and topics | `gemini-4-hydrogen` |
| `AI_MODEL_CHECK` | Model that checks them | `gemini-3.8-flash` |
| `AI_MODEL_WRITE_BACKUP` | Steps in if the writing model fails | `gemini-3-flash-preview` |
| `AI_MODEL_CHECK_BACKUP` | Steps in if the checking model fails | `gemini-3.5-flash-lite` |
| `REVIEW_MODELS` | Models for `npm run review`, separated by commas | A built-in list |

Keep the four `AI_MODEL_` values different, or the second check stops being independent. Set a backup to `off` to use none.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run verify` | Checks every built-in answer |
| `npm test` | Tests the progress and AI rules |
| `npm run typecheck` | Checks types |
| `npm run lint` | Runs ESLint |
| `npm run review` | Sends new or changed verbal questions to Gemini for a blind review. Needs `GEMINI_API_KEY` in `.env.local` |
| `npm run build` | Runs `verify` and the tests, then builds |

## Project layout

```
content/topics/    lessons and questions
scripts/verify/    answer checks, one file per topic checked by code
src/app/           pages and API routes
src/components/    interface
src/lib/           progress, statistics, maths rendering and AI logic
```
