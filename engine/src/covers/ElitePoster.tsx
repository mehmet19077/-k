import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { font } from '../engine/tokens';

loadBrandFonts();

const GOLD = '#c9a85f';
const GOLD_SOFT = 'rgba(201,168,95,0.55)';
const INK = '#050b1a';

export const elitePosterSchema = z.object({
  image: z.string(),
  size: z.tuple([z.number(), z.number()]),
  eyebrow: z.string(),
  year: z.string(),
  headline: z.string(),
  value: z.string(),
  unit: z.string(),
  valueLabel: z.string(),
  signature: z.string(),
  phone: z.string().optional(),
  logo: z.string(),
});

/** Fine gold suspension-bridge line, centred. */
const BridgeLine: React.FC<{ width: number; height: number }> = ({ width, height }) => {
  const W = 1000;
  const deck = 96;
  const t1 = 300;
  const t2 = 700;
  const top = 12;
  const y = (x: number) => {
    if (x <= t1) return top + ((deck - top) * (t1 - x)) / t1;
    if (x >= t2) return top + ((deck - top) * (x - t2)) / (W - t2);
    const k = (x - t1) / (t2 - t1);
    return top + 4 * (deck - 22 - top) * k * (1 - k);
  };
  const cable = Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'} ${((W * i) / 120).toFixed(1)} ${y((W * i) / 120).toFixed(1)}`).join(' ');
  const hangers = Array.from({ length: 23 }, (_, i) => t1 + ((t2 - t1) * (i + 0.5)) / 23);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${W} 110`}>
      <defs>
        <linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
          <stop offset="0" stopColor={GOLD} stopOpacity="0" />
          <stop offset="0.2" stopColor={GOLD} stopOpacity="1" />
          <stop offset="0.8" stopColor={GOLD} stopOpacity="1" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#fade)" fill="none" strokeLinecap="round">
        <path d={cable} strokeWidth={1.6} />
        {hangers.map((x) => (
          <line key={x} x1={x} y1={y(x)} x2={x} y2={deck} strokeWidth={0.6} />
        ))}
        {[t1, t2].map((x) => (
          <g key={x} strokeWidth={2.4}>
            <line x1={x - 6} y1={top - 6} x2={x - 6} y2={110} />
            <line x1={x + 6} y1={top - 6} x2={x + 6} y2={110} />
          </g>
        ))}
        <line x1={0} y1={deck} x2={W} y2={deck} strokeWidth={1.6} />
      </g>
    </svg>
  );
};

/**
 * Elite event poster: near-black navy, gold hairlines, centred serif
 * typography, the photo melting into the dark. Few elements, much air.
 */
export const ElitePoster: React.FC<z.infer<typeof elitePosterSchema>> = ({ image, size, eyebrow, year, headline, value, unit: unitLabel, valueLabel, signature, phone, logo }) => {
  const L = useLayout();
  const { unit, w } = L;
  const u = (n: number) => n * unit;
  const photoH = (w * size[1]) / size[0];
  const photoTop = 400;
  const caps = (s: string, px: number, color = GOLD, spacing = '0.34em', weight = 600): React.ReactNode => (
    <div style={{ fontFamily: font.display, fontWeight: weight, fontSize: u(px), letterSpacing: spacing, color, textAlign: 'center', paddingLeft: spacing }}>
      {s.toLocaleUpperCase('tr-TR')}
    </div>
  );
  const rule = (width: number) => <div style={{ width: u(width), height: Math.max(1, u(1.5)), background: GOLD, margin: '0 auto' }} />;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 50% 45%, #0c1a3a 0%, ${INK} 70%)` }}>
      {/* Photo, melting into the dark on every edge */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: u(photoTop),
          width: u(w),
          height: u(photoH),
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 70%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 70%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          maskComposite: 'intersect',
        }}
      >
        <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.85) contrast(1.08) brightness(0.92)' }} />
        <AbsoluteFill style={{ background: 'rgba(12,26,58,0.18)', mixBlendMode: 'multiply' }} />
      </div>

      {/* Header */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: u(78) }}>
        {caps(eyebrow, 22)}
        <div style={{ height: u(22) }} />
        {rule(90)}
        <div
          style={{
            fontFamily: font.serif,
            fontWeight: 800,
            fontSize: u(74),
            lineHeight: 1.08,
            color: '#fff',
            textAlign: 'center',
            marginTop: u(30),
            whiteSpace: 'pre-line',
          }}
        >
          {headline}
        </div>
        {year ? (
          <div style={{ fontFamily: font.serif, fontWeight: 800, fontSize: u(40), color: GOLD, textAlign: 'center', marginTop: u(14), letterSpacing: '0.3em', paddingLeft: '0.3em' }}>
            {year}
          </div>
        ) : null}
      </div>

      {/* Bridge hairline, resting on the photo */}
      <div style={{ position: 'absolute', left: u(90), top: u(photoTop - 20), opacity: 0.85 }}>
        <BridgeLine width={u(w - 180)} height={u((w - 180) * 0.11)} />
      </div>

      {/* Distance */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: u(photoTop + photoH - 40), textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: u(16) }}>
          <span style={{ fontFamily: font.serif, fontWeight: 800, fontSize: u(190), lineHeight: 0.9, color: '#fff', letterSpacing: '-0.02em' }}>{value}</span>
          <span style={{ fontFamily: font.display, fontWeight: 600, fontSize: u(30), letterSpacing: '0.4em', color: GOLD, paddingBottom: u(24) }}>
            {unitLabel.toLocaleUpperCase('tr-TR')}
          </span>
        </div>
        <div style={{ height: u(18) }} />
        {caps(valueLabel, 22, 'rgba(255,255,255,0.86)', '0.36em', 500)}
      </div>

      {/* Signature */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: u(62), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: u(w - 240), height: 1, background: `linear-gradient(90deg, transparent, ${GOLD_SOFT}, transparent)`, marginBottom: u(34) }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: u(22) }}>
          <Img src={staticFile(logo)} style={{ width: u(86), height: u(86), borderRadius: '50%', boxShadow: `0 0 0 ${u(2)}px ${GOLD_SOFT}` }} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: u(21), letterSpacing: '0.3em', color: '#fff' }}>{signature.toLocaleUpperCase('tr-TR')}</div>
            {phone ? <div style={{ fontFamily: font.serif, fontWeight: 800, fontSize: u(34), color: GOLD, marginTop: u(6), letterSpacing: '0.04em' }}>{phone}</div> : null}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
