<p align="center"><img src="public/assets/my-logo.png" alt="SpicyFalcon logo: a small hooded figure with glowing blue eyes" width="112"></p>

<h1 align="center">Ahmad Maruf Hossain</h1>

<p align="center">
  <b>My portfolio: the projects, with pictures and what is behind them.</b><br>
  I study Computer Science and Engineering at United International University, Dhaka, and build under the name SpicyFalcon619.
</p>

<p align="center">
  <a href="https://github.com/SpicyFalcon619/spicyfalcon619.github.io/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/SpicyFalcon619/spicyfalcon619.github.io/actions/workflows/deploy.yml/badge.svg"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white">
  <img alt="Static export on GitHub Pages" src="https://img.shields.io/badge/static-GitHub%20Pages-24292f?logo=github&logoColor=white">
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-4d8dff"></a>
</p>

<p align="center">
  <a href="https://spicyfalcon619.github.io"><b>Open the site</b></a> ·
  <a href="https://spicyfalcon619.github.io/resume.pdf">Resume (PDF)</a> ·
  <a href="https://spicyfalcon-os.vercel.app">The Windows 7 version</a> ·
  <a href="https://www.linkedin.com/in/ahmad-maruf-hossain/">LinkedIn</a>
</p>

![The first screen: name, focus, links, a profile card and three numbers](docs/home.jpg)

---

## Contents

- [What is on it](#what-is-on-it)
- [A look around](#a-look-around)
- [The projects](#the-projects)
- [How it stays current](#how-it-stays-current)
- [Design](#design)
- [Tech stack](#tech-stack)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [Change the content](#change-the-content)
- [Licence and credits](#licence-and-credits)

---

## What is on it

| Section | What you find there |
|---|---|
| **Home** | Who I am, what I focus on, and where else to find me |
| **Selected Work** | Three projects told as short case studies (the problem, what it does, where it stands), and ten more in an index. Pictures open in full size |
| **Profile** | About me, my tech stack, research interests, and a year of GitHub activity |
| **Timeline** | Lab assistant work, competitions and education |
| **Contact** | A form that reaches my inbox without leaving the page |

Every project has its own address, so one can be shared directly: [`/#shetu`](https://spicyfalcon619.github.io/#shetu), [`/#phytocast`](https://spicyfalcon619.github.io/#phytocast), and so on.

---

## A look around

![A case study: pictures of Shetu on the left; the problem, what it does and where it stands on the right](docs/work.jpg)

| The index of projects | The light theme |
|---|---|
| ![Ten projects in a list, with the chosen one opened beside it](docs/more.jpg) | ![The Nestly case study in the light theme](docs/light.jpg) |

<p align="center"><img src="docs/phone.jpg" alt="The Shetu case study on a phone" width="280"></p>

---

## The projects

| Project | In one line | Made by |
|---|---|---|
| [Shetu](https://github.com/team-anomaly-ai/shetu-congress) | An AI copilot that keeps a job safe through a long leave | Team_Anomaly |
| [Nestly](https://github.com/SpicyFalcon619/nestly-core) | Student housing in Dhaka with every bill shown first | Team of four |
| [Otium](https://github.com/otium-library/otium) | One library for everything you watch, play, read and hear | Started alone, now working as a team |
| [Field Guides](https://spicyfalcon619.github.io/java-field-guide/) | Interactive guides to Java, machine learning and AI engineering | |
| [Drawer 378](https://spicyfalcon619.github.io/University/) | My CSE degree as a searchable catalogue | |
| [PhytoCast](https://github.com/SpicyFalcon619/PhytoCast) | Plant care that acts before the leaf gets sick | Team of six |
| [SpicyFalcon OS](https://github.com/SpicyFalcon619/spicyfalcon-os) | A Windows 7 PC from about 2010, in the browser | |
| [Notehead](https://github.com/SpicyFalcon619/notehead) | Notes for YouTube that remember their moment in the video | |
| [ClearPath](https://github.com/SpicyFalcon619/ClearPath) | University clearance online | |
| [Mandela Catalogue Field Guide](https://github.com/SpicyFalcon619/mandela-catalogue) | An unofficial guide to an analog horror series | |
| [Wastopia](https://project-wastopia.vercel.app/) | The concept for a blockchain-based waste-tracking platform | Team Se7en |
| [research-os](https://github.com/SpicyFalcon619/research-os) | A workspace for learning to read papers | |
| [claude-skills-setup](https://github.com/SpicyFalcon619/claude-skills-setup) | One script for the same AI coding toolkit everywhere | |

The site says what is a prototype or a concept, and it gives the weak numbers too: PhytoCast's leaf model reaches 94.7% in validation and only 20% on field photos.

---

## How it stays current

The page is plain static files, but its numbers are not typed in by hand.

```mermaid
flowchart LR
    P["Push to main"] --> B["GitHub Actions<br/>next build"]
    T["Every six hours"] --> B
    G["GitHub API and<br/>contribution calendar"] --> B
    B --> S["Static files<br/>on GitHub Pages"]
    S --> V["Visitor's browser"]
    L["Contribution service"] -->|"today's calendar"| V
```

- The build reads my public repositories and the contribution calendar, and puts them into the page.
- When the page opens, it asks a [public contribution service](https://github.com/grubersjoe/github-contributions-api) for today's calendar. If that fails, the copy from the build stays.
- The contact form posts to a small script in my own Google account. No form company sits in between.

---

## Design

- **Neo-brutalist on purpose.** Solid panels, 2 px borders, hard shadows, square corners. Glass, bento grids and particle backgrounds were tried first, and dropped because they looked like everybody else's.
- **The work comes first.** Real screenshots, not icons. Text in one or two sentences, not one long paragraph.
- **Dark and light**, with no flash of the wrong theme while loading. The dark theme keeps the same blue but gives its shadows and borders quieter shades of it, so it is easy on the eyes.
- **Made for phones too.** On a narrow screen a project's details open right under its row, and the page never scrolls sideways, down to 320 px.
- **Keyboard and motion.** Everything can be reached with <kbd>Tab</kbd>, the arrow keys turn the pictures and <kbd>Esc</kbd> closes them. Movement stops for people who ask their system for less of it.

---

## Tech stack

| Part | Used |
|---|---|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Plain CSS with custom properties, no utility framework |
| Motion | Framer Motion, `react-type-animation` |
| Theme | `next-themes` |
| Fonts | Bricolage Grotesque and JetBrains Mono, served from the site itself through `next/font` |
| Hosting | GitHub Pages, deployed by [GitHub Actions](.github/workflows/deploy.yml) |

---

## Run it locally

You need Node.js 20.9 or newer. There are no keys or settings.

```bash
git clone https://github.com/SpicyFalcon619/spicyfalcon619.github.io.git
cd spicyfalcon619.github.io
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Static site in `out/` |
| `npm run lint` | ESLint |

---

## Project structure

```text
src/
  app/
    layout.tsx           fonts, theme, metadata, structured data for search engines
    page.tsx             reads the GitHub data and puts the sections together
    globals.css          design tokens and all styling
    robots.ts, sitemap.ts
  components/
    TopBar.tsx           navigation, resume, theme, phone menu
    Hero.tsx             name, tagline, profile card, numbers
    ProjectIndex.tsx     the case studies and the index of projects
    Shots.tsx            a project's pictures, and the full-size view
    InfoPanels.tsx       about, tech stack, research interests, GitHub activity
    GitHubHeatmap.tsx    the contribution calendar
    Timeline.tsx         milestones
    ContactCTA.tsx, ContactForm.tsx
  lib/
    projects.ts          every project: text, links, pictures
    github.ts            GitHub data at build time
    useLiveContributions.ts   today's calendar in the browser
public/
  assets/work/           project pictures (WebP, two sizes each)
  llms.txt               a plain summary for AI assistants
  resume.pdf
docs/                    pictures for this README
```

---

## Change the content

| To change | Edit |
|---|---|
| A project | [`src/lib/projects.ts`](src/lib/projects.ts). `CASES` are the case studies, `INDEX` is the list below them |
| A project's pictures | Add `name.webp` (up to 1440 px wide) and `name-s.webp` (760 px) to `public/assets/work/`, and name them in `shots` |
| About, tech stack, interests | [`src/components/InfoPanels.tsx`](src/components/InfoPanels.tsx) |
| A milestone | [`src/components/Timeline.tsx`](src/components/Timeline.tsx) |
| The resume | Replace `public/resume.pdf` |
| What search engines and AI assistants read | [`src/app/layout.tsx`](src/app/layout.tsx) and [`public/llms.txt`](public/llms.txt) |

---

## Licence and credits

The code is under the [MIT licence](LICENSE). My texts, my photo, the logo and the resume are not part of it.

The project pictures show work made with others, named in the table above. Film, series and game artwork inside the Otium pictures belongs to its owners, and so do the Windows and DOOM names and pictures inside the SpicyFalcon OS ones. The two typefaces are under the SIL Open Font License.
