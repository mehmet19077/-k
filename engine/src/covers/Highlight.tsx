import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { useLayout } from '../engine/scene/layout';
import { color } from '../engine/tokens';

export const highlightSchema = z.object({
  icon: z.enum(['kara']),
});

/** White line icons drawn on a 200x200 grid. */
const ICONS: Record<z.infer<typeof highlightSchema>['icon'], React.ReactNode> = {
  // Dry-land training: a dumbbell over a training mat.
  kara: (
    <g fill="#fff">
      <rect x="22" y="70" width="18" height="60" rx="7" />
      <rect x="44" y="58" width="20" height="84" rx="8" />
      <rect x="136" y="58" width="20" height="84" rx="8" />
      <rect x="160" y="70" width="18" height="60" rx="7" />
      <rect x="64" y="92" width="72" height="16" rx="6" />
      <rect x="40" y="160" width="120" height="9" rx="4.5" opacity="0.55" />
    </g>
  ),
};

/**
 * Instagram story-highlight cover: brand navy ground, the logo's
 * red-to-blue ring and one simple white icon, all inside the centred
 * circle Instagram shows.
 */
export const Highlight: React.FC<z.infer<typeof highlightSchema>> = ({ icon }) => {
  const { w, h, unit } = useLayout();
  const d = Math.min(w, h) * 0.82;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #13285a 0%, ${color.deep} 55%, #071230 100%)`, alignItems: 'center', justifyContent: 'center' }}>
      <svg width={d * unit} height={d * unit} viewBox="0 0 200 200">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color.signal} />
            <stop offset="1" stopColor={color.pulse} />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="92" fill="none" stroke="url(#ring)" strokeWidth="7" />
        <circle cx="100" cy="100" r="82" fill="none" stroke={color.sky} strokeWidth="1.2" opacity="0.5" />
        <g transform="translate(100 100) scale(0.62) translate(-100 -100)">{ICONS[icon]}</g>
      </svg>
    </AbsoluteFill>
  );
};
