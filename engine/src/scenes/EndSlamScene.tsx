import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile } from 'remotion';
import { z } from 'zod';
import { impactShake } from '../engine/camera/camera';
import { Flash } from '../engine/fx/Flash';
import { Particles } from '../engine/fx/Particles';
import { ease } from '../engine/motion/easing';
import { sceneBase } from '../engine/scene/schema';
import { useLayout } from '../engine/scene/layout';
import { Text } from '../engine/type/Text';
import { color } from '../engine/tokens';

export const endSlamSchema = z.object({
  ...sceneBase,
  type: z.literal('endslam'),
  logo: z.string(),
  /** Scene second the logo lands (sync to the brand name in the voice). */
  hit: z.number().default(0.25),
  words: z.array(z.object({ text: z.string(), at: z.number(), accent: z.boolean().default(false) })),
  fadeOut: z.number().default(0.5),
});

/**
 * END SLAM — the closing punch: the badge crashes in from over-scale with a
 * flash, a shockwave ring and a spray, then the sign-off words hit one by
 * one on the voice.
 */
export const EndSlamScene: React.FC<z.infer<typeof endSlamSchema>> = ({ logo, hit, words, fadeOut }) => {
  const L = useLayout();
  const { t, unit, duration, h } = L;
  const p = interpolate(t, [hit, hit + 0.28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease.impact });
  const scale = 2.4 - 1.4 * p;
  const settle = 1 + 0.03 * Math.max(0, t - hit - 0.3);
  const logoShake = impactShake('logo', t, hit + 0.2, 30, 0.45);
  const shake = words.reduce(
    (acc, w) => {
      const s = impactShake(`e${w.at}`, t, w.at, 14, 0.3);
      return { x: acc.x + s.x, y: acc.y + s.y };
    },
    { x: logoShake.x, y: logoShake.y },
  );
  const ring = Math.max(0, t - (hit + 0.22));
  const ringR = 260 + ring * 900;
  const ringA = Math.max(0, 1 - ring / 0.7);
  const size = 440;
  const black = interpolate(t, [duration - fadeOut, duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #163070 0%, ${color.deep} 45%, ${color.void} 100%)` }}>
      <AbsoluteFill style={{ transform: `translate3d(${shake.x * unit}px, ${shake.y * unit}px, 0)` }}>
        {/* Shockwave */}
        <svg width="100%" height="100%" viewBox={`0 0 ${L.w} ${h}`} style={{ position: 'absolute', inset: 0 }}>
          <circle cx={L.w / 2} cy={h * 0.38} r={ringR} fill="none" stroke={color.caustic} strokeWidth={10 * ringA + 1} opacity={ringA} />
          <circle cx={L.w / 2} cy={h * 0.38} r={ringR * 0.8} fill="none" stroke={color.signal} strokeWidth={6 * ringA} opacity={ringA * 0.7} />
        </svg>
        <Particles mode="burst" at={hit + 0.22} count={110} seed="endslam" size={5} origin={[0.5, 0.38]} />
        {/* Badge */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: h * 0.38 * unit,
            width: size * unit,
            height: size * unit,
            transform: `translate(-50%, -50%) scale(${scale * settle})`,
            opacity: p,
            filter: p < 1 ? `blur(${(1 - p) * 20 * unit}px)` : undefined,
          }}
        >
          <Img src={staticFile(logo)} style={{ width: '100%', height: '100%', borderRadius: '50%', boxShadow: `0 ${30 * unit}px ${90 * unit}px rgba(0,0,0,0.6)` }} />
        </div>
        {/* Sign-off words */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: h * 0.62 * unit, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {words.map((w, i) => (
            <Text
              key={i}
              text={w.text}
              size={118}
              move="Impact"
              at={w.at}
              align="center"
              tracking="tight"
              color={w.accent ? color.signal : color.ice}
              chroma={t < w.at ? 0 : 8 * Math.exp(-(t - w.at) * 8)}
              upper
              lineHeight={1.0}
            />
          ))}
        </div>
      </AbsoluteFill>
      <Flash at={hit + 0.22} strength={0.85} decay={0.3} />
      {words.map((w, i) => (
        <Flash key={i} at={w.at} strength={0.35} decay={0.15} />
      ))}
      <AbsoluteFill style={{ background: '#000', opacity: black }} />
    </AbsoluteFill>
  );
};
