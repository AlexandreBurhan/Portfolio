# Working on this repository

Alexandre Burhan's portfolio site. Audience: managers hiring for AI and Process
Automation and Operations Analyst roles (recruiters second). Site language: English.

## Architecture

- Next.js 15, `output: 'export'`. No API routes, server actions, middleware or
  anything that needs a server. Hosting: GitHub Pages under `/Portfolio/`, deployed by
  `.github/workflows/deploy.yml`; local paths go through `components/asset.js`.
- All copy lives in `content/site.js` and `content/projects.js`. Components hold
  no copy. Adding a project, an impact line, the CV or a demo link must be a
  content-only change.
- `band: "night" | "lilac" | "white" | "plum"` gives a project its own
  full-width band on the home page. Projects without `band` are tiles, `hero`
  ones first.
- Empty `links.demo` / `links.code`, empty `impact`, empty `site.cv`: nothing
  renders. Never ship a dead button.
- The site font is Schibsted Grotesk, self-hosted through `@fontsource-variable`.
  No Google Fonts calls. Literata stays installed for the CV only.

## Design: night plum and one pink

The look comes from the Agent OS console: a night city with one pink neon line.

- One family, Schibsted Grotesk, bold for titles. Section and project titles stop at
  76px: large, never shouting.
- Palette: night plum `#1a0f1f`, pink `#ff5cbf`, white, pale lilac `#efe4f3`,
  deep plum `#4a1240`. Flat colour only: no gradients, no drop shadows, no
  glass outside the phone tab bar. Pink always carries night-plum text.
- `app/globals.css` holds tokens, frame, navigation and project pages.
  `app/home.css` holds the home page, built from full-width bands.
- Hero (`components/HeroScene.js`, drawing in `components/scene.js`): a pile of
  requests, a gate, an empty week. Nothing crosses until the visitor presses
  Approve. It shows the working method, so keep that rule true: never let it
  play by itself. With reduced motion, requests appear in place. Off screen,
  nothing is drawn. Without JavaScript, the scene is hidden and the text stays.
- The tools themselves are the pictures. Every screen of an internal tool uses
  made-up data and says so, in the picture or its caption. "Redrawn" when the
  screen was rebuilt for the site.
- Key figures (`site.highlights`): four at most, only numbers already explained
  in a case study or in the CV.
- Python is listed as "basics". Never present it as a main skill.
- "What I do" (`site.services`): each line is backed by a project or the CV.
- Light and dark: tokens under `:root[data-theme='dark']`, a button in the
  navigation, the device setting by default.
- Up to 1100px wide, the scene stands up (pile, gate, week). Up to 900px,
  columns stack.
  Up to 760px, the tab bar (`components/MobileTabBar.js`) replaces the links.
- Videos play on click only. Figures and certificates open full screen on click
  (`components/ZoomImage.js`). All motion respects reduced motion.
- Diagrams are HTML components (`components/diagrams/`), so they reflow.
- Out: scroll reveals, page transitions, custom cursor, horizontal scroll,
  skill bars, logo walls, badges.

## Writing rules

- No em dashes anywhere. Use commas, colons, or split the sentence.
- Separator inside a line: ` | ` via `components/Separated.js`.
- Plain first person. No marketing adjectives.
- Never present planned work as done. Never invent a number.
- After the Apple Style Guide:
  - Key points (`impact`) are parallel fragments that start with a past-tense
    verb, begin with a capital and end without a period.
  - Spell out an acronym the first time a page uses it: key performance
    indicators (KPIs), large language model (LLM).
  - Numbers: one to nine in words, numerals from 10, and numerals always for
    time, percentages and measures (8 months, 45 minutes, 15%). Don't start a
    sentence with a numeral. Ranges take an en dash (300–400).
  - Serial comma before the last item of a list of three or more.
  - No ampersand in running text, unless it is part of a name. No e.g., etc.,
    i.e. or vs.: write for example, and so on, that is, versus.

## Confidentiality: hard rules

Allowed: Alexandre's name; employers Canal+, Air France KLM, papernest.

Never, in copy, alt text, captions, file names or commit messages: partner
company names, team names, agent or colleague names, spreadsheet or script IDs,
calendar addresses, API hostnames, internal URLs, UUIDs, service accounts,
workspace or channel IDs, real skill group names (use "Aggregate A", "B"...).

Inspect every screenshot before adding it. If in doubt, leave it out and ask.

The public CV (`public/Alexandre-Burhan-CV.pdf`) is printed from `cv/cv.html`
with headless Chrome (command at the top of that file). It is not the CV sent
to employers: no phone number, and client names are replaced by a generic
description. Former employers Barfield and Strime may appear in it. After any
edit, reprint it and check it is still one page.

## Before every commit

```bash
npm run build && npm run check
```

`check` fails on em dashes and internal identifiers. Organisation-specific
terms are read from `scripts/forbidden.local.txt`, which is git-ignored on
purpose: the list itself must never be published.

## Waiting on Alexandre

- More impact figures per project. The current `impact` lines only restate
  numbers already written in each case study; never add one that is not.
- BPO repo republished under `AlexandreBurhan`, then set its `links.code`
- Fuller BPO demo dataset and regenerated screenshot
- Slot-sizing model, once it is in use
