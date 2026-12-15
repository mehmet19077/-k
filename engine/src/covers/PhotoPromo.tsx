import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { color, font } from '../engine/tokens';

loadBrandFonts();

export const photoPromoSchema = z.object({
  image: z.string(),
  focus: z.tuple([z.number(), z.number()]).default([0.5, 0.5]),
  line1: z.string(),
  /** Second line, set in a solid highlight box. */
  line2: z.string(),
  heart: z.boolean().default(true),
  ctaLabel: z.string().optional(),
  /** Phone for the CTA. Pass at render time from a git-ignored props file. */
  phone: z.string().optional(),
  logo: z.string(),
  /** Fraction of the canvas height the photo fills from the top (1 = full bleed). */
  photoHeight: z.number().min(0.4).max(1).default(1),
  headlinePosition: z.enum(['top', 'bottom']).default('top'),
  headlineSize: z.number().optional(),
  /** Extra navy shade over the top of the photo (0..1), to quiet busy backgrounds. */
  topShade: z.number().min(0).max(1).default(0),
});

/** Generic chat-bubble phone icon (not a third-party logo). */
const ChatPhone: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path d="M16 2.5C8.5 2.5 2.5 8.4 2.5 15.7c0 2.6.8 5 2.1 7.1L3 29.5l6.9-1.6c1.8 1 3.9 1.5 6.1 1.5 7.5 0 13.5-5.9 13.5-13.2S23.5 2.5 16 2.5z" fill="#25d366" />
    <path
      d="M12.2 9.6c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.4s1.5 3.9 1.7 4.2c.2.3 2.8 4.5 6.9 6.1 3.4 1.3 4.1 1.1 4.8 1 .7-.1 2.4-1 2.7-1.9.3-1 .3-1.8.2-1.9-.1-.2-.4-.3-.8-.5s-2.4-1.2-2.7-1.3c-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.8-2.1-1.3-2.9z"
      fill="#fff"
    />
  </svg>
);

/**
 * Photo promo (classic serif style): full-bleed photo under a deep brand
 * blue grade, a two-line serif headline with the second line in a navy
 * highlight box, a slim contact band and the club badge at the foot.
 */
export const PhotoPromo: React.FC<z.infer<typeof photoPromoSchema>> = ({ image, focus, line1, line2, heart, ctaLabel, phone, logo, photoHeight, headlinePosition, headlineSize, topShade }) => {
  const L = useLayout();
  const { unit, h } = L;
  const u = (n: number) => n * unit;
  const tall = h / L.w > 1.6;
  const serif: React.CSSProperties = { fontFamily: font.serif, fontWeight: 800, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.01em' };
  const headSize = headlineSize ?? (tall ? 116 : 104);
  const photoPx = h * photoHeight;
  return (
    <AbsoluteFill style={{ background: color.deep }}>
      <Img
        src={staticFile(image)}
        style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: u(photoPx), objectFit: 'cover', objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%`, filter: 'saturate(1.05) contrast(1.05) brightness(1.08)' }}
      />
      {/* Brand-blue grade: unify the colours, then deepen toward the foot. */}
      <AbsoluteFill style={{ background: color.pulse, mixBlendMode: 'color', opacity: 0.24 }} />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,26,61,0.5) 0%, rgba(20,60,150,0.1) 30%, rgba(20,60,150,0) 55%, rgba(16,48,130,0.2) 80%, rgba(11,26,61,0.88) 100%)',
        }}
      />

      {topShade > 0 ? (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(11,26,61,${topShade}) 0%, rgba(11,26,61,${topShade * 0.85}) 22%, rgba(11,26,61,0) 40%)` }} />
      ) : null}
      {photoHeight < 1 ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: u(photoPx - 220),
            bottom: 0,
            background: `linear-gradient(180deg, rgba(11,26,61,0) 0%, rgba(11,26,61,0.75) 40%, ${color.deep} 62%, ${color.deep} 100%)`,
          }}
        />
      ) : null}
      {/* Headline */}
      <div
        style={{
          position: 'absolute',
          left: u(L.margin),
          ...(headlinePosition === 'top' ? { top: u(tall ? 230 : 120) } : { top: u(photoPx - headSize * 2.55 - 30) }),
        }}
      >
        <div style={{ ...serif, fontSize: u(headSize), textShadow: `0 ${u(4)}px ${u(18)}px rgba(0,0,0,0.45)` }}>{line1}</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: u(18), marginTop: u(12), background: color.deep, padding: `${u(6)}px ${u(24)}px ${u(14)}px` }}>
          <span style={{ ...serif, fontSize: u(headSize) }}>{line2}</span>
          {heart ? (
            <svg width={u(headSize * 0.62)} height={u(headSize * 0.62)} viewBox="0 0 24 24">
              <path
                d="M12 21.2 C 5.6 16.4 2 13.1 2 8.9 C 2 5.9 4.4 3.6 7.3 3.6 C 9.2 3.6 10.9 4.6 12 6.2 C 13.1 4.6 14.8 3.6 16.7 3.6 C 19.6 3.6 22 5.9 22 8.9 C 22 13.1 18.4 16.4 12 21.2 Z"
                fill={color.signal}
              />
            </svg>
          ) : null}
        </div>
      </div>

      {/* Foot: contact band + badge */}
      <div style={{ position: 'absolute', left: u(L.margin), right: u(L.margin), bottom: u(tall ? 120 : 64), display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          {ctaLabel ? (
            <div style={{ fontFamily: font.display, fontWeight: 500, fontSize: u(26), letterSpacing: '0.24em', color: 'rgba(255,255,255,0.92)' }}>
              {ctaLabel.toLocaleUpperCase('tr-TR')}
            </div>
          ) : null}
          {phone ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: u(14), marginTop: u(12) }}>
              <ChatPhone size={u(54)} />
              <span style={{ ...serif, fontSize: u(54), letterSpacing: '0.01em' }}>{phone}</span>
            </div>
          ) : null}
        </div>
        <Img
          src={staticFile(logo)}
          style={{ width: u(tall ? 190 : 170), height: u(tall ? 190 : 170), borderRadius: '50%', boxShadow: `0 ${u(10)}px ${u(30)}px rgba(0,0,0,0.45)` }}
        />
      </div>
    </AbsoluteFill>
  );
};
