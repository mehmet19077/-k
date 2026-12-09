import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { LaneRopes } from '../engine/fx/LaneRopes';
import { LaneTrails } from '../engine/fx/LaneTrails';
import { WaterGlints } from '../engine/fx/WaterGlints';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { color, font } from '../engine/tokens';

loadBrandFonts();

export const campaignSchema = z.object({
  badge: z.string(),
  headline: z.string(),
  value: z.string(),
  subline: z.string(),
  date: z.string(),
  terms: z.array(z.string()),
  logo: z.string(),
  wordmark: z.string(),
  tagline: z.string(),
  /** Contact line (name / phone). Pass at render time; never hard-code personal data in the repo. */
  contact: z.string().optional(),
});

/**
 * Campaign key visual (post 4:5, story 9:16, A3 print): two light trails
 * down two lanes — two people, side by side — and one big number.
 * Static; laid out in layout units so it renders sharp at print size.
 */
export const Campaign: React.FC<z.infer<typeof campaignSchema>> = ({ badge, headline, value, subline, date, terms, logo, wordmark, tagline, contact }) => {
  const L = useLayout();
  const { unit, w, h } = L;
  const ratio = h / w;
  const tall = ratio > 1.6;
  const print = ratio > 1.38 && ratio < 1.45;
  const horizon = tall ? 0.6 : print ? 0.6 : 0.62;
  const u = (n: number) => n * unit;
  const valueSize = tall ? 420 : print ? 400 : 330;
  const chars = Array.from(value);
  const valueColors = [color.sky, color.signal, color.pulse];
  const base: React.CSSProperties = { fontFamily: font.display, color: color.ice, margin: 0 };

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${color.void} 0%, #081430 ${horizon * 100}%, #030610 100%)` }}>
      <WaterGlints intensity={0.5} horizon={horizon} spread={1.1} speed={0} seed="campaign" />
      <LaneRopes z={0.4} horizon={horizon} camHeight={0.9} opacity={0.9} />
      <LaneTrails
        horizon={horizon}
        trails={[
          { x: -0.62, rgb: '214,50,40' },
          { x: 0.62, rgb: '47,111,214' },
        ]}
      />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 50% 30%, rgba(47,111,214,0.18) 0%, rgba(0,0,0,0) 70%)` }} />

      {/* Header: brand lock-up */}
      <div style={{ position: 'absolute', left: u(L.margin), top: u(tall ? 90 : 64), display: 'flex', alignItems: 'center', gap: u(20) }}>
        <Img src={staticFile(logo)} style={{ width: u(96), height: u(96), borderRadius: '50%' }} />
        <div style={{ ...base, fontWeight: 700, fontSize: u(26), letterSpacing: '0.24em' }}>{wordmark.toLocaleUpperCase('tr-TR')}</div>
      </div>

      {/* Message block */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), top: u(tall ? 270 : 210) }}>
        <div
          style={{
            display: 'inline-block',
            padding: `${u(12)}px ${u(26)}px`,
            borderRadius: u(16),
            background: color.gold,
            color: color.deep,
            fontFamily: font.display,
            fontWeight: 800,
            fontSize: u(28),
            letterSpacing: '0.14em',
          }}
        >
          {badge.toLocaleUpperCase('tr-TR')}
        </div>
        <div style={{ ...base, fontWeight: 800, fontSize: u(100), lineHeight: 1.0, letterSpacing: '-0.035em', marginTop: u(30), whiteSpace: 'pre-line' }}>
          {headline}
        </div>
        <div style={{ ...base, fontWeight: 800, fontSize: u(valueSize), lineHeight: 0.92, letterSpacing: '-0.06em', marginTop: u(14), textShadow: `0 ${u(20)}px ${u(60)}px rgba(0,0,0,0.5)` }}>
          {chars.map((c, i) => (
            <span key={i} style={{ color: valueColors[Math.min(i, valueColors.length - 1)] }}>
              {c}
            </span>
          ))}
        </div>
        <div style={{ ...base, fontWeight: 700, fontSize: u(tall ? 50 : 44), letterSpacing: '0.2em', color: color.sky, marginTop: u(8) }}>
          {subline.toLocaleUpperCase('tr-TR')}
        </div>
      </div>

      {/* Legibility under the small print. */}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,6,11,0) 62%, rgba(4,6,11,0.78) 80%, rgba(4,6,11,0.92) 100%)' }} />
      {/* Footer: date, terms, tagline */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), bottom: u(tall ? 90 : 56) }}>
        <div style={{ ...base, fontWeight: 800, fontSize: u(40), letterSpacing: '-0.01em' }}>{date}</div>
        <div style={{ height: u(6), width: u(140), background: color.signal, margin: `${u(18)}px 0 ${u(20)}px` }} />
        {terms.map((t, i) => (
          <div key={i} style={{ ...base, fontWeight: 500, fontSize: u(tall || print ? 27 : 24), lineHeight: 1.45, color: 'rgba(238,243,250,0.82)' }}>
            · {t}
          </div>
        ))}
        {contact ? (
          <div style={{ ...base, fontWeight: 700, fontSize: u(tall || print ? 36 : 32), marginTop: u(22), color: color.ice }}>{contact}</div>
        ) : null}
        <div style={{ ...base, fontWeight: 700, fontSize: u(30), letterSpacing: '0.16em', color: color.sky, marginTop: u(contact ? 16 : 26) }}>
          {tagline.toLocaleUpperCase('tr-TR')}
        </div>
      </div>
    </AbsoluteFill>
  );
};
