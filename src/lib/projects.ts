// Every project on the page. The first three are told as case studies, the rest are in the index below them.
// Pictures live in public/assets/work: <file>.webp (up to 1440 px wide) and <file>-s.webp (up to 760 px).

export type Shot = { file: string; w: number; h: number; label: string; alt: string };

export type ProjectLink = { href: string; text: string };

type Base = {
  /** Used in the address: /#shetu opens the project. */
  id: string;
  title: string;
  /** One sentence that says what it is. */
  line: string;
  /** Who made it, where it was not me alone or that needs saying. */
  by?: string;
  tags: string[];
  links: ProjectLink[];
};

export type CaseStudy = Base & { problem: string; built: string; now: string; shots: Shot[] };

export type IndexProject = Base & {
  points: string[];
  shots?: Shot[];
  /** For projects without a screen: a real piece of the thing itself. */
  sample?: { label: string; text: string };
};

export const CASES: CaseStudy[] = [
  {
    id: 'shetu',
    title: 'Shetu',
    line: 'An AI copilot that keeps a job safe through a long leave. It is built around maternity leave and useful for any planned one.',
    by: 'Team_Anomaly',
    problem: 'Much of what a person does at work is written down nowhere. When they go on leave, that work disappears or quietly moves to someone else for good.',
    built: 'An interview in Bangla, English or Banglish turns real duties into a Role Map, with an exact quote for every duty. The AI then proposes who covers what, and twelve fixed rules check coverage, capacity and fairness. Approval stays locked until every rule passes, and at return nothing moves to a colleague for good without the employee’s agreement.',
    now: 'Final Round of the International AI Builders Congress 2026 (InfraSphere domain, Human+AI challenge). An earlier version reached Round 2 of Grameenphone FutureMakers 2026. It is live, with synthetic data.',
    tags: ['FastAPI', 'Next.js', 'PostgreSQL', 'Groq and Gemini', 'Team project', 'Finalist'],
    links: [
      { href: 'https://shetu-congress.vercel.app', text: 'Open the live app' },
      { href: 'https://github.com/team-anomaly-ai/shetu-congress', text: 'Code' },
    ],
    shots: [
      { file: 'shetu-overview', w: 1440, h: 900, label: 'Overview', alt: 'Shetu’s overview: what needs attention, four figures and a calendar of everyone’s leave' },
      { file: 'shetu-interview', w: 1440, h: 900, label: 'Interview', alt: 'The interview in Banglish on the left, and the Role Map it fills in on the right' },
      { file: 'shetu-cover', w: 1440, h: 900, label: 'Cover plan', alt: 'A cover plan: two colleagues, the duties each one takes, and their hours' },
      { file: 'shetu-leave', w: 1440, h: 900, label: 'During leave', alt: 'A leave in progress, drawn as a bridge from before the leave to the return' },
    ],
  },
  {
    id: 'nestly',
    title: 'Nestly',
    line: 'Student housing near Dhaka’s campuses, with every bill shown before you commit. It is the project I’m proudest of.',
    by: 'Team of four',
    problem: 'Students choose a room by its rent, then meet the other bills, the landlord and the flatmates after moving in.',
    built: 'Every listing itemises rent, utilities and fees. Flatmates get a compatibility score over eight dimensions before anyone moves, administrators verify landlords, shared bills split themselves, and Nestly Exchange trades second-hand furniture with offers and counter-offers. Messages arrive in real time.',
    now: 'Live and open. The listings in the pictures are demo data.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Realtime', 'Team project'],
    links: [
      { href: 'https://nestly-core.vercel.app', text: 'Open the live site' },
      { href: 'https://github.com/SpicyFalcon619/nestly-core', text: 'Code' },
    ],
    shots: [
      { file: 'nestly-listing', w: 1440, h: 900, label: 'A room', alt: 'A room on Nestly with its full monthly cost: rent, electricity, gas, water, internet and fees' },
      { file: 'nestly-listings', w: 1440, h: 900, label: 'Search', alt: 'Browsing rooms with filters for area, type and highest monthly cost' },
      { file: 'nestly-exchange', w: 1440, h: 900, label: 'Exchange', alt: 'Nestly Exchange, a second-hand market with a fan, a desk lamp and a steel almirah' },
    ],
  },
  {
    id: 'otium',
    title: 'Otium',
    line: 'One library for everything you watch, play, read and hear, as a native Windows app.',
    by: 'Started alone, now working as a team',
    problem: 'Films sit on one site, anime on another, games and music on two more, and none of them knows what the others know.',
    built: 'Otium gathers lists, ratings and progress from services such as Simkl, IMDb, Letterboxd, MyAnimeList, AniList, Steam, Epic and Spotify, shows each title once, and says why it suggests the next one. A WinUI 3 window in C# talks to a Python engine that runs on the PC and uses only the standard library, so the library stays on that PC.',
    now: 'In the Microsoft Store as Otium Library, open source, and it updates itself.',
    tags: ['C#', 'WinUI 3', '.NET 10', 'Python', 'Microsoft Store'],
    links: [
      { href: 'https://otium-library.vercel.app', text: 'Open the website' },
      { href: 'https://github.com/otium-library/otium', text: 'Code' },
      { href: 'https://apps.microsoft.com/detail/9P35J2MG8DQH', text: 'Microsoft Store' },
    ],
    shots: [
      { file: 'otium-ratings', w: 1440, h: 836, label: 'Ratings map', alt: 'Every episode of a series as a heatmap of its rating, season by season' },
      { file: 'otium-home', w: 1440, h: 836, label: 'Home', alt: 'Otium’s home screen: the next episode in large, and a row of series to carry on with' },
      { file: 'otium-series', w: 1200, h: 697, label: 'Light theme', alt: 'A series in the light theme, with ratings from three sites side by side' },
      { file: 'otium-lounge', w: 1200, h: 697, label: 'Lounge', alt: 'The Lounge, which picks one title from a row of covers' },
    ],
  },
];

export const INDEX: IndexProject[] = [
  {
    id: 'field-guides',
    title: 'Field Guides',
    line: 'Three interactive learning sites, for Java, machine learning and AI engineering, on one shared app.',
    points: [
      'The Java guide follows UIU’s OOP courses (CSE 1115 and 1116) and grew out of the notes I wrote for classmates.',
      'Code runs in the browser, and the output shown beside it is real captured output.',
      'A rail map shows your progress. There is a glossary and Ctrl+K search.',
      'The ML guide is a work in progress, archived on Zenodo (v0.1.0, DOI 10.5281/zenodo.24795720).',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Java', 'Python', 'Teaching'],
    links: [
      { href: 'https://spicyfalcon619.github.io/java-field-guide/', text: 'Java' },
      { href: 'https://spicyfalcon619.github.io/ml-research-journey/', text: 'Machine learning' },
      { href: 'https://spicyfalcon619.github.io/ai-engineering-journey/', text: 'AI engineering' },
    ],
    shots: [
      { file: 'guides-java', w: 1440, h: 900, label: 'Java', alt: 'The Java Field Guide’s home page, with the whole course drawn as a rail map' },
      { file: 'guides-lesson', w: 1440, h: 900, label: 'A lesson', alt: 'A lesson about loops, with the path of the course beside it' },
      { file: 'guides-ml', w: 1440, h: 900, label: 'ML', alt: 'The ML Field Guide’s home page, from Python to machine learning' },
    ],
  },
  {
    id: 'drawer-378',
    title: 'Drawer 378',
    line: 'My whole CSE degree as a searchable catalogue: 3,000+ files across 37 courses.',
    points: [
      'Search forgives typing mistakes and understands course abbreviations.',
      'PDFs, slides, documents and notebooks open in a built-in viewer, and whole folders are zipped in the browser.',
      'GitHub Pages caps a site at 1 GB, so a Python pipeline spreads the files over five sites and publishes them with one command.',
    ],
    tags: ['JavaScript', 'Python', 'PDF.js', 'GitHub Pages', 'Automation'],
    links: [{ href: 'https://spicyfalcon619.github.io/University/', text: 'Open the archive' }],
    shots: [
      { file: 'drawer-courses', w: 1440, h: 900, label: 'Courses', alt: 'The drawer of course cards, sorted by trimester, under a search box and filters' },
      { file: 'drawer-home', w: 1440, h: 900, label: 'Front', alt: 'Drawer 378’s front page: eight trimesters with the number of files in each' },
    ],
  },
  {
    id: 'phytocast',
    title: 'PhytoCast',
    line: 'Plant care that acts before the leaf gets sick, on one ESP32.',
    by: 'Team of six, Electronics Laboratory',
    points: [
      'It forecasts leaf-spot risk from temperature and humidity, waters in calibrated pulses, runs a fan and a shade, watches the tank and the rain, and deters pests.',
      'A Flask dashboard shows live what it does and why. The picture shows simulated data.',
      'The MobileNetV2 leaf model, trained on 87,867 images in 38 classes, reaches 94.7% validation accuracy but only 20% on unseen field photos. That is why the sensor forecast stays the main defence.',
    ],
    tags: ['ESP32', 'C++', 'Flask', 'MobileNetV2', 'IoT', 'Team project'],
    links: [{ href: 'https://github.com/SpicyFalcon619/PhytoCast', text: 'Code' }],
    shots: [{ file: 'phytocast', w: 1220, h: 762, label: 'Dashboard', alt: 'The PhytoCast dashboard: temperature, humidity, soil moisture, tank, rain, motion and a log of actions' }],
  },
  {
    id: 'spicyfalcon-os',
    title: 'SpicyFalcon OS',
    line: 'My other portfolio: a Windows 7 PC from about 2010, rebuilt in the browser.',
    points: [
      'A window manager with snap, shake, peek and Flip 3D, a taskbar, a Start menu, a file explorer and a sound system, with no UI kit underneath.',
      'The games Windows 7 came with, written again for the browser, and the original DOOM shareware.',
      '33 hidden things, and keyboard shortcuts for most of it.',
    ],
    tags: ['React', 'Zustand', 'Vite', 'three.js', 'Web Audio'],
    links: [
      { href: 'https://spicyfalcon-os.vercel.app', text: 'Boot it' },
      { href: 'https://github.com/SpicyFalcon619/spicyfalcon-os', text: 'Code' },
    ],
    shots: [
      { file: 'os-desktop', w: 1440, h: 810, label: 'Desktop', alt: 'The desktop with the Start menu open, an Explorer window and the media player playing' },
      { file: 'os-games', w: 1440, h: 1080, label: 'Games', alt: 'Chess Titans, DOOM, Mahjong Titans and Solitaire, each in its own window' },
      { file: 'os-web', w: 1280, h: 720, label: 'The web of 2010', alt: 'Internet Explorer on a small web from 2010, with a Messenger chat in front' },
    ],
  },
  {
    id: 'notehead',
    title: 'Notehead',
    line: 'A Chrome extension for notes that remember which moment of the video they are about.',
    points: [
      'Notes sit beside the video, and every line keeps its time. One click goes back to it.',
      'One key puts the video frame into the note, another quotes what was just said, in whole sentences.',
      'Export to Markdown, Notion or print. It has no dependencies, and the notes stay in your browser.',
    ],
    tags: ['JavaScript', 'Chrome extension', 'Manifest V3', 'Notion API'],
    links: [{ href: 'https://github.com/SpicyFalcon619/notehead', text: 'Code and install' }],
    shots: [
      { file: 'notehead-notes', w: 1440, h: 810, label: 'Notes', alt: 'A lecture playing with the notes beside it: times in the margin, a video frame and a checklist' },
      { file: 'notehead-library', w: 1440, h: 810, label: 'Library', alt: 'The library: the last video with its note, ready to go on, and all the others below' },
    ],
  },
  {
    id: 'clearpath',
    title: 'ClearPath',
    line: 'University clearance without the walk from office to office.',
    points: [
      'A student applies once, and six departments review online, with dues and a chat inside the application.',
      'The registrar sees where requests pile up.',
      'A PDF certificate unlocks when the last department approves.',
    ],
    tags: ['PHP', 'MySQL', 'Full-stack'],
    links: [{ href: 'https://github.com/SpicyFalcon619/ClearPath', text: 'Code' }],
    shots: [
      { file: 'clearpath-student', w: 1440, h: 860, label: 'Student', alt: 'A student’s clearance: four of six departments have approved, and Finance waits for a fee' },
      { file: 'clearpath-overview', w: 1440, h: 860, label: 'Registrar', alt: 'The registrar’s overview, with the departments where requests wait' },
      { file: 'clearpath-certificate', w: 1287, h: 910, label: 'Certificate', alt: 'The finished clearance certificate for a demo student' },
    ],
  },
  {
    id: 'mandela',
    title: 'Mandela Catalogue Field Guide',
    line: 'An unofficial, interactive guide to an analog horror series.',
    by: 'Fan project',
    points: [
      'A tape explorer, case files, theories and comments with votes and moderation, accounts, and an admin area that edits the whole site.',
      'One async database interface runs on local SQLite or hosted Turso, with unit and Playwright tests.',
      'It stores none of the series’ footage or artwork.',
    ],
    tags: ['Next.js', 'TypeScript', 'SQLite', 'Turso', 'Playwright'],
    links: [
      { href: 'https://mandela-catalogue.vercel.app', text: 'Open the live site' },
      { href: 'https://github.com/SpicyFalcon619/mandela-catalogue', text: 'Code' },
    ],
    shots: [
      { file: 'mandela-tapes', w: 1440, h: 900, label: 'Tapes', alt: 'Every video in the series as a bar of its running time, in order of release' },
      { file: 'mandela-files', w: 1440, h: 900, label: 'Case files', alt: 'Paper cards about the characters, some of it blacked out' },
      { file: 'mandela-home', w: 1440, h: 900, label: 'Home', alt: 'The guide’s title screen, filled with static' },
    ],
  },
  {
    id: 'wastopia',
    title: 'Wastopia',
    line: 'The concept for a blockchain-based waste-tracking and incentive platform.',
    by: 'Team Se7en',
    points: [
      'The site and the whitepaper are live. The blockchain layer is planned, not built.',
      'Won “Best Emerging Team” (Blockchain) at UIU CSE FEST 2025.',
    ],
    tags: ['Blockchain', 'Research', 'Next.js'],
    links: [{ href: 'https://project-wastopia.vercel.app/', text: 'Read the concept' }],
    shots: [{ file: 'wastopia', w: 1440, h: 900, label: 'Site', alt: 'The Wastopia site: the concept, an overview and the reasons for it' }],
  },
  {
    id: 'research-os',
    title: 'research-os',
    line: 'A beginner-friendly workspace for learning to find, read and judge academic papers.',
    points: [
      'Note templates, a literature matrix and a read-only Zotero sync with offline tests in CI.',
      'The AI is set up as a mentor that coaches and does not write for you.',
      'Archived on Zenodo with a DOI (v1.0.0). It is a learning workspace, not a research result.',
    ],
    tags: ['Python', 'Zotero', 'GitHub Actions', 'Zenodo'],
    links: [
      { href: 'https://github.com/SpicyFalcon619/research-os', text: 'Code' },
      { href: 'https://doi.org/10.5281/zenodo.24794310', text: 'DOI on Zenodo' },
    ],
    sample: {
      label: 'From the note template',
      text: '## 3. Why it matters\n\nWhy is the problem important?\nDistinguish the authors\' stated\nmotivation from my own\ninterpretation.\n\n## 4. Main contribution\n\nWhat is new compared with\nprevious work?',
    },
  },
  {
    id: 'claude-skills-setup',
    title: 'claude-skills-setup',
    line: 'One script that installs the same AI coding toolkit on any machine.',
    points: [
      'Design skills checked in a real browser, Playwright and 84 brand design systems, in PowerShell and Bash.',
      'Safe to run again: it updates what is already there.',
      'Tools that copy browser logins are left out on purpose.',
    ],
    tags: ['PowerShell', 'Bash', 'Automation'],
    links: [{ href: 'https://github.com/SpicyFalcon619/claude-skills-setup', text: 'Code' }],
    sample: {
      label: 'From install.sh',
      text: 'step() {\n  STEP=$((STEP + 1))\n  printf \'\\n[%d/%d] %s\\n\' \\\n    "$STEP" "$TOTAL" "$1"\n}\n\ncommand -v git >/dev/null 2>&1 \\\n  || die "git is required."',
    },
  },
];

export const PROJECT_COUNT = CASES.length + INDEX.length;
