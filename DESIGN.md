---
name: Aptitude
description: Calm, high-contrast practice for placement aptitude tests.
colors:
  page: "#eeefee"
  surface: "#ffffff"
  sunken: "#f4f6f4"
  ink: "#0b0f0d"
  muted: "#525b56"
  line: "#dde2de"
  control-line: "#858f89"
  accent: "#00694f"
  accent-soft: "#e1f1e8"
  action: "#0b0f0d"
  on-action: "#ffffff"
  right: "#0b6b36"
  right-soft: "#e2f4e8"
  wrong: "#ad2218"
  wrong-soft: "#fdebe9"
  page-dark: "#0b0f0d"
  surface-dark: "#151a17"
  sunken-dark: "#1d2420"
  ink-dark: "#f1f5f2"
  muted-dark: "#a8b3ac"
  line-dark: "#29312c"
  control-line-dark: "#75827a"
  accent-dark: "#7fd6a4"
  accent-soft-dark: "#17332a"
  action-dark: "#ffffff"
  on-action-dark: "#0b0f0d"
  right-dark: "#7ddb9d"
  right-soft-dark: "#142e1f"
  wrong-dark: "#ff9d92"
  wrong-soft-dark: "#3a1b18"
  mesh-deep: "#00543e"
  mesh-teal: "#006054"
  mesh-leaf: "#34a853"
  mesh-lime: "#bed48a"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  question:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  detail:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.6
  code:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  block: "0.75rem"
  inner: "1.125rem"
  card: "1.75rem"
  pill: "9999px"
spacing:
  card-phone: "1.25rem"
  card: "2rem"
  between-cards: "1.5rem"
  page-side-phone: "1rem"
  page-side: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-dark:
    backgroundColor: "{colors.action-dark}"
    textColor: "{colors.on-action-dark}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  button-on-mesh:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  answer-option:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inner}"
    padding: "0.625rem 0.75rem"
  answer-option-right:
    backgroundColor: "{colors.right-soft}"
    textColor: "{colors.ink}"
  answer-option-wrong:
    backgroundColor: "{colors.wrong-soft}"
    textColor: "{colors.ink}"
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.5rem"
---

# Design System: Aptitude

The live values are the CSS variables in `src/app/globals.css`. If this file and the code differ, fix whichever is wrong in the same change.

## Overview

**Creative North Star: "Green shows where you are. Solid shows what you read."**

A student opens this on a phone with 10 to 30 minutes to spare. A static green gradient marks the top of each page. Everything that must be read sits below it on solid white, or near-black in dark mode, with strong contrast and nothing moving.

The look comes from one reference the owner supplied: a rounded profile card on a soft green mesh, with black and white pill buttons. It was given for colour and card style only.

**Key Characteristics:**
- One gradient per page, always at the top, always still.
- Large rounded cards that overlap the bottom edge of the gradient.
- Black pill buttons in light mode, white in dark mode.
- One typeface. Equal-width digits wherever numbers are compared.
- Light and dark are equal, not a main theme and a spare.

## Colors

Deep green against near-neutral greys that lean slightly green. Black and white do the work, and colour carries meaning.

### Primary
- **Deep Green** (`accent`): links, focus rings and the marker for the current tab. A lighter green replaces it in dark mode.
- **Ink** (`action`): the main button. It swaps to white in dark mode.

### Neutral
- **Page** (`page`): behind the cards.
- **Surface** (`surface`): cards, options, and the bars on a phone.
- **Sunken** (`sunken`): worked examples, tables, code and hover states inside a card.
- **Muted** (`muted`): secondary text. It still passes 4.5:1 on every solid surface.
- **Line** (`line`) separates rows. **Control line** (`control-line`) outlines things you can press or type in, at 3:1 or more.

### Meaning
- **Right** and **Wrong**, each with a soft background. Used only for results and errors.

### Gradient
- **Mesh** (`mesh-deep` to `mesh-lime`): `/mesh.webp`, and `/mesh-tall.webp` on phones, over a CSS gradient that shows until the image loads. White text stays on the deep green side.

### Named Rules
**The Green Is Not a Button Rule.** Green never fills a button. Before checking, a chosen answer is black and white, so that green can only mean correct.

**The Two Signals Rule.** Right and wrong always have an icon and a word as well as a colour.

## Typography

**Font:** Geist, for everything except code. Code uses the device's own monospace font.
**Maths:** KaTeX, turned into HTML on the server, at 1.08 times the text around it.

### Hierarchy
- **Display** (600, 3rem, 2.25rem on phones): the page title, on the gradient.
- **Headline** (600, 1.875rem): the parts of a lesson. List pages use 1.5rem.
- **Title** (600, 1.25rem): ideas and shortcuts within a part.
- **Question** (500, 1.375rem, 1.25rem on phones): the question being answered.
- **Body** (400, 1rem): up to 68 characters a line.
- **Detail** (400, 0.9375rem): notes, counts and captions.
- **Label** (500, 0.8125rem): phones only, for the tab labels, code, and tables on screens under 23rem wide.

### Named Rules
**The Steady Digits Rule.** Timers, scores, counts and tables use tabular figures, so numbers never jump.

## Layout

- Content is at most 72rem wide, with side margins of 1.5rem, or 1rem on phones.
- The first card rises 3.5rem into the gradient.
- A lesson has a 13rem side list from 64rem up. Below that the list becomes one row that stays in view.
- Lists of topics are two columns from 40rem up, divided by lines, not boxed one by one.
- Practice is one column at every size.
- On phones, the links move to a solid bottom bar. During practice, Skip and Check take its place under the thumb.

### Named Rules
**The No Sideways Rule.** The page never scrolls sideways, down to 320 pixels. A wide formula, table or code block scrolls inside its own box and can be reached by keyboard. When text is enlarged, a button or count on the right drops below its row.

## Elevation & Depth

Depth comes mostly from surface colour. One soft shadow lifts cards and floating bars.

### Shadow Vocabulary
- **Lift** (`0 1px 2px rgb(11 40 28 / 0.05), 0 12px 32px -16px rgb(11 40 28 / 0.22)`): cards, the top bar, the timer and the answer bar. Dark mode uses black at a higher strength.

### Named Rules
**The Three Glass Rule.** Only the top bar, the timer and the score card may be glass, and never more than two on one screen. Each turns solid where blur isn't supported or the reader asks for less transparency.

## Shapes

- **Card** (1.75rem) for cards. **Inner** (1.125rem) for options and boxes in a card. **Block** (0.75rem) for tables and code. **Pill** for buttons, search and bars.
- Corners get smaller as things sit deeper inside a card.
- Icons are Lucide outlines, 1.25rem. No emoji.

## Components

### Buttons
Pills, 3rem high. Primary dims to 85% on hover. Secondary has a control line and turns sunken on hover. On the gradient, the button is white in both themes. Disabled buttons turn sunken with muted text.

### Answer options
Full-width rows at least 3.5rem high, with a round letter mark. Chosen: ink border and a filled mark. After checking: soft green with a tick and "Correct", or soft red with a cross and "Your answer".

### What a question starts from
Passage, clues, table or code, shown above the question at the reading width. Tables have a caption and align numbers to the right. On phones they use smaller text and tighter cells so every column fits. Code keeps its spacing. The same block appears in lessons, practice and the score list.

### Timer
Counts down from the target, then up with "over". It never locks a question and can be hidden.

### Score card
The one large glass surface. Shows the score, accuracy, average time and answers over target.

### Cards and lists
Cards hold one subject each. Inside a card use lines, space or a sunken box, never another card.

### Inputs
Search is a pill 3.5rem high with a control line. Errors are written in words next to the field.

### Focus
A 2.5px accent outline with a 3px gap, white on the gradient. Never removed without a visible replacement.

### Motion
Short colour changes and a small arrow nudge, about 200ms. Nothing moves by itself. All of it stops when the reader asks for less motion.

## Do's and Don'ts

### Do:
- **Do** put anything longer than a sentence on a solid surface.
- **Do** say how an answer was checked: worked out by code, run as code, or answered separately by a second AI model.
- **Do** label AI work "AI-generated", and show both answers when two checks disagree.
- **Do** keep touch targets at 44px or more.
- **Do** write short, plain sentences. Name the button after what it does.

### Don't:
- **Don't** use purple or blue gradients, glowing blobs or moving backgrounds.
- **Don't** add glass anywhere beyond the three named places.
- **Don't** use emoji as icons.
- **Don't** add marketing heroes, slogans or filler copy.
- **Don't** put white text on the pale lime end of the gradient.
- **Don't** say or suggest that a question was "asked in company X".
