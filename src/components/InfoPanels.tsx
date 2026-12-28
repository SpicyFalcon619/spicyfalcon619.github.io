'use client';

import ScrollReveal from './ScrollReveal';
import { TrophyIcon, SparkIcon, GitHubIcon, CapIcon, PinIcon, JoystickIcon } from './Icons';
import GitHubHeatmap from './GitHubHeatmap';
import { useLiveContributions } from '@/lib/useLiveContributions';
import type { GitHubStats, ContributionData } from '@/lib/github';

const TECH_GROUPS = [
  { area: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'PHP'] },
  { area: 'Data and machine learning', items: ['NumPy', 'Pandas', 'scikit-learn', 'PyTorch'] },
  { area: 'Web and backend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Flask', 'Supabase'] },
  { area: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQLite / Turso'] },
  { area: 'Tools and systems', items: ['Git', 'GitHub Actions', 'Playwright', 'ESP32', 'Linux (Arch)', 'Hyprland'] },
];
export const TECH = TECH_GROUPS.flatMap((g) => g.items);

const INTERESTS = [
  { area: 'AI and Machine Learning', topics: ['Machine learning', 'Data science', 'Large language models', 'Applied AI with people in the loop', 'NLP for Bangla and Banglish'] },
  { area: 'Human-Computer Interaction', topics: ['Human-centred AI', 'Explainable and controllable AI', 'Interactive ML'] },
];

const HIGHLIGHTS = [
  { icon: TrophyIcon, text: 'Finalist (Final Round) at the International AI Builders Congress 2026 with Team_Anomaly, for Shetu — an AI copilot that keeps a job safe through leave, where the AI proposes, twelve rules check and people decide' },
  { icon: TrophyIcon, text: 'Selected as Undergraduate Assistant (UGA) in the CSE department at UIU — supporting students in lab courses since July 2026, starting with the Database Management System Lab' },
  { icon: PinIcon, text: 'Built Nestly with three teammates — a housing & flatmate-matching platform for UIU students on Next.js and Supabase; the project I\'m proudest of, and a fully original idea' },
  { icon: SparkIcon, text: 'Made Otium, a native Windows app that keeps films, series, anime, games and music in one library; it is in the Microsoft Store and open source' },
  { icon: CapIcon, text: 'Teach through three interactive Field Guides (Java, ML, AI Engineering) where every example runs in the browser; the Java one follows UIU\'s OOP courses' },
  { icon: SparkIcon, text: 'Published Drawer 378 — my whole degree (3,000+ files, 37 courses) as a searchable archive that juniors use for past papers and slides' },
  { icon: TrophyIcon, text: 'Won "Best Emerging Team" at UIU CSE FEST 2025 with Wastopia, the concept for a blockchain waste-tracking platform' },
  { icon: JoystickIcon, text: 'Off the keyboard: casual gaming (Valorant Gold 3 among others), Rubik’s cubes, tuning Arch Linux + Hyprland' },
];

export default function InfoPanels({ githubStats, contributions }: { githubStats: GitHubStats; contributions: ContributionData }) {
  const activity = useLiveContributions(contributions);
  return (
    <ScrollReveal id="profile" className="container">
      <div className="panel-row">
        <div className="info-panel-v3">
          <h2 className="panel-title">About</h2>
          <p className="about-p">
            I&apos;m <strong>SpicyFalcon619</strong> — a CSE undergrad at United International University (3rd year, 8th trimester) and an Undergraduate Assistant in the CSE department&apos;s lab courses. I build complete, working products, teach what I learn through interactive guides, and am going deep on machine learning &amp; AI.
          </p>
          <ul className="highlight-list">
            {HIGHLIGHTS.map((h) => (
              <li key={h.text}>
                <h.icon size={15} />
                <span>{h.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="info-panel-v3">
          <h2 className="panel-title">Tech Stack</h2>
          {TECH_GROUPS.map((g) => (
            <div className="tech-group" key={g.area}>
              <h3>{g.area}</h3>
              <div className="tech-grid">
                {g.items.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="interests-panel" id="research">
        <h2 className="panel-title">Research Interests</h2>
        <p className="interests-lead">
          I want to work on <strong>AI that people can understand and stay in control of</strong>, from how it explains itself to how it handles Bangla and code-mixed Banglish. My blockchain work (finalist at Blockchain Olympiad Bangladesh 2025, third at the UIU Computer Club competition, best emerging team at UIU CSE FEST 2025) is where I started.
        </p>
        <div className="interest-grid">
          {INTERESTS.map((g) => (
            <div className="interest-group" key={g.area}>
              <h3>{g.area}</h3>
              <div className="tech-grid">
                {g.topics.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="activity-panel">
        <div className="activity-head">
          <div className="now-learning">
            <SparkIcon size={20} />
            <div>
              <div className="award-title">Currently learning: Deep learning with PyTorch, and React</div>
              <div className="award-sub muted">Python, NumPy, pandas, classical ML basics and JavaScript done; next, FastAPI apps with a model behind them</div>
            </div>
          </div>
          <a className="text-link small" href="https://spicyfalcon619.github.io/ml-research-journey/" target="_blank" rel="noreferrer">Open the ML Field Guide &rarr;</a>
        </div>

        <GitHubHeatmap data={activity.data} />

        <div className="github-live">
          <GitHubIcon size={16} />
          <span>{githubStats.publicRepos} public repos</span>
          <span className="dot-sep">&middot;</span>
          <span>mostly {githubStats.topLanguages.slice(0, 2).join(' & ')}</span>
          <span className="dot-sep">&middot;</span>
          <span>active {activity.lastActive ?? githubStats.lastActive}</span>
        </div>
      </div>
    </ScrollReveal>
  );
}
