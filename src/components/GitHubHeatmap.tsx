'use client';

import { useRef, useState, type PointerEvent } from 'react';
import type { ContributionData, ContributionDay } from '@/lib/github';

function label(d: ContributionDay): string {
  const date = new Date(`${d.date}T00:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  if (d.count === undefined) return date;
  const n = d.count === 0 ? 'No contributions' : `${d.count.toLocaleString('en-GB')} contribution${d.count === 1 ? '' : 's'}`;
  return `${n} on ${date}`;
}

export default function GitHubHeatmap({ data }: { data: ContributionData }) {
  const wrap = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [tip, setTip] = useState<{ text: string; x: number; y: number; below: boolean } | null>(null);

  if (!data.days.length) return null;

  function show(e: PointerEvent<HTMLDivElement>) {
    const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-i]');
    const box = wrap.current;
    if (!cell || !box) return;
    clearTimeout(timer.current);
    const c = cell.getBoundingClientRect();
    const w = box.getBoundingClientRect();
    const top = c.top - w.top;
    const below = top < 36; // no room above the first rows: put it under the square instead
    const x = c.left - w.left + box.scrollLeft + c.width / 2;
    setTip({
      text: label(data.days[Number(cell.dataset.i)]),
      x: Math.min(Math.max(x, 130), Math.max(box.scrollWidth - 130, 130)),
      y: below ? top + c.height + 6 : top - 6,
      below,
    });
  }

  function hide(e: PointerEvent<HTMLDivElement>) {
    clearTimeout(timer.current);
    if (e.pointerType === 'mouse') setTip(null);
    else timer.current = setTimeout(() => setTip(null), 2500); // a tap stays readable for a moment
  }

  return (
    <div className="contrib-wrap" ref={wrap}>
      <div className="contrib-head">
        <span className="contrib-total">{data.total.toLocaleString()} contributions in the last year</span>
      </div>

      <div
        className="contrib-grid"
        style={{ gridTemplateColumns: `repeat(${data.weeks}, 11px)` }}
        onPointerOver={show}
        onPointerDown={show}
        onPointerLeave={hide}
      >
        {data.days.map((d, i) => (
          <div
            key={d.date}
            data-i={i}
            className={`contrib-cell l${d.level}`}
            style={{ gridRow: d.row + 1, gridColumn: d.col + 1 }}
            role="img"
            aria-label={label(d)}
          />
        ))}
      </div>

      {tip && (
        <div className={`contrib-tip${tip.below ? ' below' : ''}`} style={{ left: tip.x, top: tip.y }} aria-hidden="true">
          {tip.text}
        </div>
      )}

      <div className="contrib-legend">
        <span>Less</span>
        <i className="contrib-cell l0" />
        <i className="contrib-cell l1" />
        <i className="contrib-cell l2" />
        <i className="contrib-cell l3" />
        <i className="contrib-cell l4" />
        <span>More</span>
      </div>
    </div>
  );
}
