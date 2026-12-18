import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { color, font } from '../engine/tokens';

loadBrandFonts();

export const eventPosterSchema = z.object({
  image: z.string(),
  /** Pixel size of the photo; it is shown uncropped, full width. */
  size: z.tuple([z.number(), z.number()]),
  kicker: z.string(),
  headline: z.string(),
  /** Big number + unit, e.g. ['800', 'M']. */
  value: z.tuple([z.string(), z.string()]),
  valueLabel: z.string(),
  /** Optional line under the distance. */
  tagline: z.string().optional(),
  ctaLabel: z.string(),
  phone: z.string().optional(),
  logo: z.string(),
});

/** Generic suspension-bridge line drawing (two towers, main cable, hangers, deck). */
const Bridge: React.FC<{ width: number; height: number }> = ({ width, height }) => {
  const W = 1000;
  const H = 160;
  const deck = 128;
  const t1 = 250;
  const t2 = 750;
  const top = 18;
  const sag = (x: number) => {
    if (x < t1) return deck - ((deck - top) * x) / t1 + 30 * Math.sin((Math.PI * x) / t1) * 0;
    if (x > t2) return top + ((deck - top) * (x - t2)) / (W - t2);
    const k = (x - t1) / (t2 - t1);
    return top + 4 * (deck - 28 - top) * k * (1 - k);
  };
  const cable = Array.from({ length: 101 }, (_, i) => {
    const x = (W * i) / 100;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${sag(x).toFixed(1)}`;
  }).join(' ');
  const hangers = Array.from({ length: 31 }, (_, i) => t1 + ((t2 - t1) * (i + 0.5)) / 31);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <g stroke={color.sky} fill="none" strokeLinecap="round">
        <path d={cable} strokeWidth={3} />
        {hangers.map((x) => (
          <line key={x} x1={x} y1={sag(x)} x2={x} y2={deck} strokeWidth={1} opacity={0.7} />
        ))}
        {[t1, t2].map((x) => (
          <g key={x} strokeWidth={7}>
            <line x1={x - 9} y1={top - 6} x2={x - 9} y2={H} />
            <line x1={x + 9} y1={top - 6} x2={x + 9} y2={H} />
            <line x1={x - 9} y1={top + 30} x2={x + 9} y2={top + 30} strokeWidth={4} />
          </g>
        ))}
        <line x1={0} y1={deck} x2={W} y2={deck} strokeWidth={5} />
      </g>
    </svg>
  );
};

/**
 * Event / race preparation poster: headline over a bridge line drawing,
 * the photo uncropped across the full width, then the big distance and
 * the contact band. Static.
 */
export const EventPoster: React.FC<z.infer<typeof eventPosterSchema>> = ({ image, size, kicker, headline, value, valueLabel, tagline, ctaLabel, phone, logo }) => {
  const L = useLayout();
  const { unit, w } = L;
  const u = (n: number) => n * unit;
  const photoH = (w * size[1]) / size[0];
  const photoTop = 370;
  const base: React.CSSProperties = { fontFamily: font.display, color: '#fff', margin: 0 };
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #071230 0%, ${color.deep} 45%, #081638 100%)` }}>
      {/* Header */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), top: u(58) }}>
        <div style={{ ...base, fontWeight: 700, fontSize: u(25), letterSpacing: '0.2em', color: color.sky }}>{kicker.toLocaleUpperCase('tr-TR')}</div>
        <div style={{ ...base, fontWeight: 800, fontSize: u(88), lineHeight: 1.02, letterSpacing: '-0.03em', marginTop: u(14), whiteSpace: 'pre-line' }}>{headline}</div>
      </div>
      {/* Bridge sitting on the photo's top edge */}
      <div style={{ position: 'absolute', left: 0, top: u(photoTop - 96), opacity: 0.9 }}>
        <Bridge width={u(w)} height={u(100)} />
      </div>
      {/* Photo, uncropped */}
      <div style={{ position: 'absolute', left: 0, top: u(photoTop), width: u(w), height: u(photoH) }}>
        <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.05) contrast(1.04)' }} />
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(7,18,48,0.25) 0%, rgba(7,18,48,0) 18%, rgba(7,18,48,0) 70%, rgba(11,26,61,0.95) 100%)' }} />
      </div>
      {/* Distance */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), top: u(photoTop + photoH - 70), display: 'flex', alignItems: 'flex-end', gap: u(26) }}>
        <div style={{ ...base, fontWeight: 800, fontSize: u(200), lineHeight: 0.85, letterSpacing: '-0.05em' }}>
          <span style={{ color: color.signal }}>{value[0]}</span>
          <span style={{ fontSize: u(110), marginLeft: u(10) }}>{value[1]}</span>
        </div>
        <div style={{ ...base, fontWeight: 700, fontSize: u(30), lineHeight: 1.2, letterSpacing: '0.1em', paddingBottom: u(14), whiteSpace: 'pre-line' }}>
          {valueLabel.toLocaleUpperCase('tr-TR')}
        </div>
      </div>
      {tagline ? (
        <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), top: u(photoTop + photoH + 150) }}>
          <div style={{ width: u(120), height: u(6), background: color.signal, marginBottom: u(22) }} />
          <div style={{ fontFamily: font.serif, fontWeight: 800, fontSize: u(54), lineHeight: 1.1, color: '#fff', whiteSpace: 'pre-line' }}>{tagline}</div>
        </div>
      ) : null}
      {/* Contact band */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), bottom: u(48), display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ ...base, fontWeight: 500, fontSize: u(24), letterSpacing: '0.22em', opacity: 0.9 }}>{ctaLabel.toLocaleUpperCase('tr-TR')}</div>
          {phone ? <div style={{ fontFamily: font.serif, fontWeight: 800, fontSize: u(50), color: '#fff', marginTop: u(8) }}>{phone}</div> : null}
        </div>
        <Img src={staticFile(logo)} style={{ width: u(140), height: u(140), borderRadius: '50%', boxShadow: `0 ${u(10)}px ${u(30)}px rgba(0,0,0,0.45)` }} />
      </div>
    </AbsoluteFill>
  );
};
