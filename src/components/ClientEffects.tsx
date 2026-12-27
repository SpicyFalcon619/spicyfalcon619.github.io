'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import CustomCursor from './CustomCursor';

export default function ClientEffects({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      {children}
    </MotionConfig>
  );
}
