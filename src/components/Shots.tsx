'use client';

/* eslint-disable @next/next/no-img-element -- the site is a static export without an image server, so srcSet is written by hand */

import { useRef, useState, type KeyboardEvent } from 'react';
import type { Shot } from '@/lib/projects';
import { CloseIcon } from './Icons';

const small = (s: Shot) => `/assets/work/${s.file}-s.webp`;
const large = (s: Shot) => `/assets/work/${s.file}.webp`;

/** Pictures of one project: one in a frame, the others a click away, and any of them in full size. */
export default function Shots({ shots, title, sizes }: { shots: Shot[]; title: string; sizes: string }) {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[at];
  const many = shots.length > 1;

  const step = (by: number) => setAt((n) => (n + by + shots.length) % shots.length);
  const onKey = (e: KeyboardEvent) => {
    if (!many) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <div className="shots">
      <button
        className="shot-frame"
        onClick={() => { setOpen(true); dialog.current?.showModal(); }}
        aria-label={`${title}, ${shot.label}: open the picture in full size`}
      >
        <img key={shot.file} src={large(shot)} srcSet={`${small(shot)} 760w, ${large(shot)} ${shot.w}w`} sizes={sizes} width={shot.w} height={shot.h} alt={shot.alt} loading="lazy" decoding="async" />
      </button>

      {many && (
        <div className="shot-tabs" role="group" aria-label={`Pictures of ${title}`}>
          {shots.map((s, i) => (
            <button key={s.file} className="shot-tab" aria-pressed={i === at} onClick={() => setAt(i)}>{s.label}</button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        className="shot-dialog"
        aria-label={`${title}, pictures`}
        onClose={() => setOpen(false)}
        onKeyDown={onKey}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
      >
        {open && (
          <div className="shot-large">
            <img src={large(shot)} width={shot.w} height={shot.h} alt={shot.alt} />
            <div className="shot-bar">
              <p>{shot.alt}</p>
              {many && (
                <>
                  <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous picture">&larr;</button>
                  <button className="icon-btn" onClick={() => step(1)} aria-label="Next picture">&rarr;</button>
                </>
              )}
              <button className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Close"><CloseIcon size={18} /></button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
