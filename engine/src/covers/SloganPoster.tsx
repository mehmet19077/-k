import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { z } from 'zod';
import { loadBrandFonts } from '../engine/fonts';
import { useLayout } from '../engine/scene/layout';
import { color, font } from '../engine/tokens';

loadBrandFonts();

export const sloganPosterSchema = z.object({
  image: z.string(),
  /** Photo focus (fractions) kept in frame. */
  focus: z.tuple([z.number(), z.number()]).default([0.5, 0.5]),
  line1: z.string(),
  line2: z.string(),
  logo: z.string(),
});

const Heart: React.FC<{ size: number; fill: string; rotate?: number; style?: React.CSSProperties }> = ({ size, fill, rotate = 0, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ transform: `rotate(${rotate}deg)`, overflow: 'visible', ...style }}>
    <path
      d="M12 21.2 C 5.6 16.4 2 13.1 2 8.9 C 2 5.9 4.4 3.6 7.3 3.6 C 9.2 3.6 10.9 4.6 12 6.2 C 13.1 4.6 14.8 3.6 16.7 3.6 C 19.6 3.6 22 5.9 22 8.9 C 22 13.1 18.4 16.4 12 21.2 Z"
      fill={fill}
    />
  </svg>
);

/**
 * Friendly "Canva-style" social poster: light brand-blue ground, the photo
 * in a rounded white frame, the slogan on a tilted sticker card, hearts
 * and the club badge. Static.
 */
export const SloganPoster: React.FC<z.infer<typeof sloganPosterSchema>> = ({ image, focus, line1, line2, logo }) => {
  const L = useLayout();
  const { unit, w, h } = L;
  const u = (n: number) => n * unit;
  const tall = h / w > 1.6;
  const pad = 56;
  const photo = tall
    ? { left: pad, top: 470, width: w - pad * 2, height: 1080 }
    : { left: pad, top: pad + 20, width: w - pad * 2, height: h - pad * 2 - 20 };
  const card = tall ? { left: 70, top: 150, rotate: -2.5 } : { left: 90, top: 120, rotate: -3 };
  const logoSize = tall ? 230 : 210;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 15%, #ffffff 0%, rgba(255,255,255,0) 45%), linear-gradient(160deg, #dbe8fb 0%, ${color.sky} 55%, #6f9fe6 100%)`,
      }}
    >
      {/* Soft wave ribbons in the ground */}
      <svg width={w * unit} height={h * unit} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', inset: 0 }}>
        {[0.2, 0.55, 0.88].map((y, i) => (
          <path
            key={i}
            d={`M -50 ${h * y} C ${w * 0.25} ${h * y - 60}, ${w * 0.5} ${h * y + 60}, ${w + 50} ${h * y - 20}`}
            stroke={i === 1 ? 'rgba(214,50,40,0.18)' : 'rgba(255,255,255,0.55)'}
            strokeWidth={i === 1 ? 10 : 16}
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* Photo in a rounded white frame */}
      <div
        style={{
          position: 'absolute',
          left: u(photo.left),
          top: u(photo.top),
          width: u(photo.width),
          height: u(photo.height),
          borderRadius: u(48),
          background: '#fff',
          padding: u(14),
          boxShadow: `0 ${u(24)}px ${u(60)}px rgba(11,26,61,0.28)`,
          transform: `rotate(${tall ? 1.2 : 0}deg)`,
        }}
      >
        <Img
          src={staticFile(image)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%`,
            borderRadius: u(36),
            filter: 'saturate(1.08) contrast(1.04)',
          }}
        />
      </div>

      {/* Slogan sticker */}
      <div
        style={{
          position: 'absolute',
          left: u(card.left),
          top: u(card.top),
          padding: `${u(30)}px ${u(44)}px ${u(34)}px`,
          borderRadius: u(40),
          background: '#ffffff',
          boxShadow: `0 ${u(18)}px ${u(40)}px rgba(11,26,61,0.25)`,
          transform: `rotate(${card.rotate}deg)`,
          fontFamily: font.display,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: u(tall ? 64 : 58), color: color.deep, lineHeight: 1.05, letterSpacing: '-0.01em' }}>{line1}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: u(16) }}>
          <div style={{ fontWeight: 800, fontSize: u(tall ? 94 : 92), color: color.signal, lineHeight: 1.0, letterSpacing: '-0.035em' }}>{line2}</div>
          <Heart size={u(tall ? 80 : 82)} fill={color.signal} rotate={8} />
        </div>
        {/* Little blue underline swoosh */}
        <svg width={u(300)} height={u(30)} viewBox="0 0 300 30" style={{ display: 'block', marginTop: u(6) }}>
          <path d="M 4 20 C 80 4, 180 4, 296 16" stroke={color.pulse} strokeWidth={9} fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Floating hearts */}
      <Heart size={u(70)} fill={color.pulse} rotate={-14} style={{ position: 'absolute', right: u(70), top: u(tall ? 120 : 70) }} />
      <Heart size={u(44)} fill={color.signal} rotate={12} style={{ position: 'absolute', right: u(tall ? 120 : 170), top: u(tall ? 400 : 160) }} />
      <Heart size={u(36)} fill="#ffffff" rotate={-6} style={{ position: 'absolute', left: u(60), bottom: u(tall ? 300 : 90) }} />

      {/* Club badge */}
      <div
        style={{
          position: 'absolute',
          right: u(tall ? 70 : 80),
          bottom: u(tall ? 150 : 80),
          width: u(logoSize),
          height: u(logoSize),
          borderRadius: '50%',
          background: '#fff',
          padding: u(8),
          boxShadow: `0 ${u(14)}px ${u(34)}px rgba(11,26,61,0.35)`,
          transform: 'rotate(6deg)',
        }}
      >
        <Img src={staticFile(logo)} style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
      </div>
      {tall ? (
        <div
          style={{
            position: 'absolute',
            left: u(pad),
            bottom: u(170),
            fontFamily: font.display,
            fontWeight: 700,
            fontSize: u(34),
            letterSpacing: '0.2em',
            color: color.deep,
          }}
        >
          NON STOP · SPOR KULÜBÜ
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
