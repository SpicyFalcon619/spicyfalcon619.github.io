'use client';

import { useEffect, useState } from 'react';
import type { ContributionData } from './github';

// The site is static, so the numbers baked in at build time go stale. When the page opens, fetch the current
// calendar (GitHub does not let a browser read its own, this public service does) and swap it in. If the request
// fails for any reason, the build-time copy stays.
const LIVE_URL = 'https://github-contributions-api.jogruber.de/v4/SpicyFalcon619?y=last';

type ApiDay = { date: string; count: number; level: number };

function toCalendar(total: number, list: ApiDay[]): ContributionData {
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  const firstRow = new Date(`${sorted[0].date}T00:00:00Z`).getUTCDay(); // columns are weeks starting on Sunday
  const days = sorted.map((d, i) => ({
    date: d.date,
    level: d.level,
    count: d.count,
    row: (i + firstRow) % 7,
    col: Math.floor((i + firstRow) / 7),
  }));
  return { weeks: days[days.length - 1].col + 1, total, days };
}

function since(date: string): string {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const n = Math.round((today - Date.parse(`${date}T00:00:00Z`)) / 86_400_000);
  return n <= 0 ? 'today' : n === 1 ? 'yesterday' : `${n}d ago`;
}

export function useLiveContributions(built: ContributionData) {
  const [live, setLive] = useState<{ data: ContributionData; lastActive: string | null }>({ data: built, lastActive: null });

  useEffect(() => {
    const stop = new AbortController();
    fetch(LIVE_URL, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json: { total?: { lastYear?: number }; contributions?: ApiDay[] }) => {
        const list = json.contributions;
        const total = json.total?.lastYear;
        if (!list?.length || typeof total !== 'number') return;
        const data = toCalendar(total, list);
        const last = data.days.filter((d) => d.level > 0).pop();
        setLive({ data, lastActive: last ? since(last.date) : null });
      })
      .catch(() => {}); // keep the build-time copy
    return () => stop.abort();
  }, []);

  return live;
}
