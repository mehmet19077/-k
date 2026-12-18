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
  /** Reels cover: keep every element inside the centred 3:4 crop the profile grid shows. */
  gridSafe: z.boolean().default(false),
  /** Small line above the lock-up (e.g. campaign dates). */
  footnote: z.string().optional(),
  /** light: keep the photo bright, shade only behind the text. */
  tone: z.enum(['dark', 'light']).default('dark'),
});

/**
 * Social cover (Reels 9:16 / grid 4:5): graded photo, date and kicker at
 * the top, the message low, the brand lock-up at the foot. Static: every
 * text is rendered in its settled pose.
 */
export const Cover: React.FC<z.infer<typeof coverSchema>> = ({ image, focus, date, kicker, title, accent, logo, wordmark, gridSafe, footnote, tone }) => {
  const L = useLayout();
  const { unit, w, h, portrait } = L;
  const tall = h / w > 1.5;
  const settled = -10;
  const logoSize = tall ? 120 : 96;
  // The profile grid crops a 9:16 cover to its centred 3:4 window (1080x1440 of 1920).
  const gridTop = gridSafe && tall ? (h - (L.w * 4) / 3) / 2 : 0;
  return (
    <AbsoluteFill style={{ background: color.void }}>
      <Img
        src={staticFile(image)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%`,
          filter: tone === 'light' ? 'contrast(1.06) saturate(1.12) brightness(1.06)' : 'contrast(1.12) saturate(0.9) brightness(0.92)',
        }}
      />
      {tone === 'light' ? (
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(11,26,61,0.72) 0%, rgba(11,26,61,0.45) 24%, rgba(11,26,61,0) 36%, rgba(11,26,61,0) 66%, rgba(11,26,61,0.55) 80%, rgba(11,26,61,0.75) 100%)',
          }}
        />
      ) : (
        <>
          <AbsoluteFill style={{ background: 'rgba(11,26,61,0.22)', mixBlendMode: 'multiply' }} />
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, rgba(4,6,11,0.92) 0%, rgba(4,6,11,0.55) ${tall ? 18 : 22}%, rgba(4,6,11,0) ${tall ? 34 : 40}%, rgba(4,6,11,0) ${tall ? 52 : 46}%, rgba(4,6,11,0.8) ${tall ? 74 : 72}%, rgba(4,6,11,0.95) 100%)`,
            }}
          />
          <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)' }} />
        </>
      )}
      <div style={L.at(L.margin, gridTop ? gridTop + 40 : h * (tall ? 0.065 : 0.06), L.measure)}>
        {kicker ? <Text text={kicker} size={tall ? 36 : 32} weight={700} tracking="wide" color={color.ice} at={settled} upper /> : null}
        <div style={{ height: 10 * unit }} />
        {date ? <Text text={date} size={tall ? 190 : 150} weight={800} tracking="tight" color={color[accent]} at={settled} upper lineHeight={0.95} /> : null}
        {gridTop ? (
          <div style={{ marginTop: 16 * unit }}>
            <Text text={title} size={96} at={settled} lineHeight={1.02} />
          </div>
        ) : null}
      </div>
      {gridTop ? null : (
      <div style={L.at(L.margin, h * (tall ? 0.68 : 0.705), L.measure)}>
        <Text text={title} size={tall ? 124 : 90} at={settled} lineHeight={1.02} />
        <div style={{ marginTop: (tall ? 34 : 24) * unit, width: 160 * unit, height: 8 * unit, background: color[accent] }} />
      </div>
      )}
      {footnote ? (
        <div
          style={{
            ...L.at(L.margin, h - (gridTop ? gridTop + 40 : portrait ? 60 : 50) - logoSize - 70),
            fontFamily: 'NS Display',
            fontWeight: 800,
            fontSize: (tall ? 44 : 38) * unit,
            color: color.ice,
            textShadow: '0 4px 18px rgba(0,0,0,0.5)',
          }}
        >
          {footnote}
        </div>
      ) : null}
      <div
        style={{
          ...L.at(L.margin, h - (gridTop ? gridTop + 40 : portrait ? 60 : 50) - logoSize),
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
