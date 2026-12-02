import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { colorToken } from '../engine/scene/schema';
import { Text } from '../engine/type/Text';
import { color } from '../engine/tokens';

loadBrandFonts();

export const coverSchema = z.object({
  /** Background photo under public/. */
  image: z.string(),
  /** Focus point of the photo (fractions), kept in frame on every aspect ratio. */
  focus: z.tuple([z.number(), z.number()]).default([0.5, 0.45]),
  date: z.string().optional(),
  kicker: z.string().optional(),
  title: z.string(),
  accent: colorToken.default('signal'),
  logo: z.string(),
  wordmark: z.string(),
});

/**
 * Social cover (Reels 9:16 / grid 4:5): graded photo, date and kicker at
 * the top, the message low, the brand lock-up at the foot. Static: every
 * text is rendered in its settled pose.
 */
export const Cover: React.FC<z.infer<typeof coverSchema>> = ({ image, focus, date, kicker, title, accent, logo, wordmark }) => {
  const L = useLayout();
  const { unit, w, h, portrait } = L;
  const tall = h / w > 1.5;
  const settled = -10;
  const logoSize = tall ? 120 : 96;
  return (
    <AbsoluteFill style={{ background: color.void }}>
      <Img
        src={staticFile(image)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%`,
          filter: 'contrast(1.12) saturate(0.9) brightness(0.92)',
        }}
      />
      <AbsoluteFill style={{ background: 'rgba(11,26,61,0.22)', mixBlendMode: 'multiply' }} />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(4,6,11,0.92) 0%, rgba(4,6,11,0.55) ${tall ? 18 : 22}%, rgba(4,6,11,0) ${tall ? 34 : 40}%, rgba(4,6,11,0) ${tall ? 52 : 46}%, rgba(4,6,11,0.8) ${tall ? 74 : 72}%, rgba(4,6,11,0.95) 100%)`,
        }}
      />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)' }} />
      <div style={L.at(L.margin, h * (tall ? 0.065 : 0.06), L.measure)}>
        {kicker ? <Text text={kicker} size={tall ? 36 : 32} weight={700} tracking="wide" color={color.ice} at={settled} upper /> : null}
        <div style={{ height: 10 * unit }} />
        {date ? <Text text={date} size={tall ? 190 : 150} weight={800} tracking="tight" color={color[accent]} at={settled} upper lineHeight={0.95} /> : null}
      </div>
      <div style={L.at(L.margin, h * (tall ? 0.68 : 0.705), L.measure)}>
        <Text text={title} size={tall ? 124 : 90} at={settled} lineHeight={1.02} />
        <div style={{ marginTop: (tall ? 34 : 24) * unit, width: 160 * unit, height: 8 * unit, background: color[accent] }} />
      </div>
      <div
        style={{
          ...L.at(L.margin, h - (portrait ? 60 : 50) - logoSize),
          display: 'flex',
          alignItems: 'center',
          gap: 22 * unit,
        }}
      >
        <Img src={staticFile(logo)} style={{ width: logoSize * unit, height: logoSize * unit, borderRadius: '50%' }} />
        <Text text={wordmark} size={tall ? 30 : 26} weight={700} tracking="wide" color={color.ice} at={settled} upper />
      </div>
    </AbsoluteFill>
  );
};
