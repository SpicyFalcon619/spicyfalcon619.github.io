'use client';

import { useSyncExternalStore } from 'react';

// True when the visitor asked their system for less motion. False on the server.
const LESS = '(prefers-reduced-motion: reduce)';
const watch = (changed: () => void) => {
  const mq = window.matchMedia(LESS);
  mq.addEventListener('change', changed);
  return () => mq.removeEventListener('change', changed);
};

export const useLessMotion = () => useSyncExternalStore(watch, () => window.matchMedia(LESS).matches, () => false);
