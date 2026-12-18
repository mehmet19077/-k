import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { color, font } from '../engine/tokens';

loadBrandFonts();

export const lightEventPosterSchema = z.object({
  image: z.string(),
  focus: z.tuple([z.number(), z.number()]).default([0.5, 0.6]),
  eyebrow: z.string(),
  headline1: z.string(),
  headline2: z.string(),
  /** Route: left and right end labels and the line above it. */
  routeLeft: z.string(),
  routeRight: z.string(),
  routeLabel: z.string(),
  value: z.string(),
  valueLabel: z.string(),
  ctaLabel: z.string(),
  phone: z.string().optional(),
});

/** Swim route between two continents: dots, a wave path and an arrow toward the finish (left). */
const Route: React.FC<{ width: number; left: string; right: string; label: string; unit: number }> = ({ width, left, right, label, unit }) => {
  const W = 1000;
  const wave = Array.from({ length: 121 }, (_, i) => {
    const x = 120 + (760 * i) / 120;
    const y = 60 + Math.sin((i / 120) * Math.PI * 6) * 9;
    return `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const caps: React.CSSProperties = { fontFamily: font.display, fontWeight: 800, letterSpacing: '0.16em', color: color.deep };
  return (
    <div style={{ position: 'relative', width }}>
      <div style={{ ...caps, fontWeight: 700, fontSize: 24 * unit, letterSpacing: '0.3em', textAlign: 'center', color: color.signal, paddingLeft: '0.3em' }}>{label}</div>
      <svg width={width} height={width * 0.12} viewBox={`0 0 ${W} 120`} style={{ display: 'block', marginTop: 4 * unit }}>
        <path d={wave} stroke={color.pulse} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="2 16" />
        <path d="M 150 60 L 178 44 L 178 76 Z" fill={color.pulse} />
        <circle cx={90} cy={60} r={22} fill={color.signal} />
        <circle cx={90} cy={60} r={9} fill="#fff" />
        <circle cx={910} cy={60} r={22} fill={color.pulse} />
        <circle cx={910} cy={60} r={9} fill="#fff" />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 * unit }}>
        <span style={{ ...caps, fontSize: 30 * unit }}>{left}</span>
        <span style={{ ...caps, fontSize: 30 * unit }}>{right}</span>
      </div>
    </div>
  );
};

/**
 * Light event poster: the photo bright and nearly full-bleed, a white wash
 * at the top for the headline and the continent-to-continent route, and a
 * white card at the foot with the distance and contact.
 */
export const LightEventPoster: React.FC<z.infer<typeof lightEventPosterSchema>> = (p) => {
  const L = useLayout();
  const { unit, w } = L;
  const u = (n: number) => n * unit;
  return (
    <AbsoluteFill style={{ background: '#fff' }}>
      <Img
        src={staticFile(p.image)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${p.focus[0] * 100}% ${p.focus[1] * 100}%`, filter: 'saturate(1.06) brightness(1.04)' }}
      />
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(240,246,255,0.9) 24%, rgba(240,246,255,0.55) 33%, rgba(255,255,255,0) 42%)',
        }}
      />

      {/* Header */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), top: u(52), textAlign: 'center' }}>
        <div style={{ fontFamily: font.display, fontWeight: 700, fontSize: u(24), letterSpacing: '0.22em', color: color.pulse, paddingLeft: '0.22em' }}>
          {p.eyebrow.toLocaleUpperCase('tr-TR')}
        </div>
        <div style={{ fontFamily: font.display, fontWeight: 800, fontSize: u(96), lineHeight: 1.0, letterSpacing: '-0.035em', color: color.signal, marginTop: u(14) }}>
          {p.headline1.toLocaleUpperCase('tr-TR')}
        </div>
        <div style={{ fontFamily: font.display, fontWeight: 800, fontSize: u(60), lineHeight: 1.05, letterSpacing: '-0.025em', color: color.deep, marginTop: u(4) }}>
          {p.headline2}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: u(22) }}>
          <Route width={u(w - L.margin * 2 - 60)} left={p.routeLeft} right={p.routeRight} label={p.routeLabel.toLocaleUpperCase('tr-TR')} unit={unit} />
        </div>
      </div>

      {/* Foot card */}
      <div
        style={{
          position: 'absolute',
          left: u(44),
          right: u(44),
          bottom: u(40),
          background: 'rgba(255,255,255,0.95)',
          borderRadius: u(30),
          padding: `${u(24)}px ${u(34)}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: `0 ${u(16)}px ${u(40)}px rgba(11,26,61,0.25)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: u(18) }}>
          <span style={{ fontFamily: font.display, fontWeight: 800, fontSize: u(104), lineHeight: 0.9, letterSpacing: '-0.05em', color: color.signal }}>{p.value}</span>
          <span style={{ fontFamily: font.display, fontWeight: 800, fontSize: u(26), lineHeight: 1.15, letterSpacing: '0.08em', color: color.deep, whiteSpace: 'pre-line' }}>
            {p.valueLabel.toLocaleUpperCase('tr-TR')}
          </span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: u(19), letterSpacing: '0.14em', color: color.mist }}>{p.ctaLabel.toLocaleUpperCase('tr-TR')}</div>
          {p.phone ? <div style={{ fontFamily: font.display, fontWeight: 800, fontSize: u(38), color: color.deep, marginTop: u(4), whiteSpace: 'nowrap' }}>{p.phone}</div> : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
