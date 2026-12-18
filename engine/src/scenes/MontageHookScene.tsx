import React from 'react';
import { AbsoluteFill, interpolate, Sequence, staticFile } from 'remotion';
import { Video } from '@remotion/media';
import { z } from 'zod';
import { impactShake } from '../engine/camera/camera';
import { Flash } from '../engine/fx/Flash';
import { ease } from '../engine/motion/easing';
import { sceneBase } from '../engine/scene/schema';
import { useLayout } from '../engine/scene/layout';
import { Text } from '../engine/type/Text';
import { color } from '../engine/tokens';

export const montageHookSchema = z.object({
  ...sceneBase,
  type: z.literal('montage'),
  /** Rapid cuts: each clip plays `cut` seconds from its `from`. */
  clips: z.array(z.object({ src: z.string(), from: z.number() })).min(2),
  cut: z.number().default(0.42),
  /** Headline lines slammed in at their times (sync to the voice). */
  lines: z.array(z.object({ text: z.string(), at: z.number(), accent: z.boolean().default(false) })),
  size: z.number().default(132),
});

/**
 * MONTAGE HOOK — the opening punch: rapid cuts of the best moments, a zoom
 * kick and a soft flash on every cut, and the headline slammed in line by
 * line with flash and shake on the beat of the voice.
 */
export const MontageHookScene: React.FC<z.infer<typeof montageHookSchema>> = ({ clips, cut, lines, size }) => {
  const L = useLayout();
  const { t, fps, unit, duration } = L;
  const per = Math.round(cut * fps);
  const shake = lines.reduce(
    (acc, l) => {
      const s = impactShake(`m${l.at}`, t, l.at, 26, 0.4);
      return { x: acc.x + s.x, y: acc.y + s.y };
    },
    { x: 0, y: 0 },
  );
  const local = (t % cut) / cut;
  const kick = 1.14 - 0.14 * ease.arrive(Math.min(1, local * 1.4));
  return (
    <AbsoluteFill style={{ background: color.void }}>
      <AbsoluteFill style={{ transform: `translate3d(${shake.x * unit}px, ${shake.y * unit}px, 0) scale(${kick})` }}>
        {Array.from({ length: Math.ceil(duration / cut) }, (_, i) => {
          const c = clips[i % clips.length];
          return (
            <Sequence key={i} from={i * per} durationInFrames={per} premountFor={10}>
              <AbsoluteFill>
                <Video
                  src={staticFile(c.src)}
                  trimBefore={Math.round(c.from * fps)}
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.18) saturate(1.05) brightness(0.9)' }}
                />
              </AbsoluteFill>
            </Sequence>
          );
        })}
      </AbsoluteFill>
      {/* Grade + centre darkening for the headline */}
      <AbsoluteFill style={{ background: 'rgba(11,26,61,0.3)', mixBlendMode: 'multiply' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 85% 40% at 50% 50%, rgba(4,6,11,0.72) 0%, rgba(4,6,11,0.2) 70%, rgba(4,6,11,0) 100%)' }} />
      {/* Soft flash on every cut */}
      {Array.from({ length: Math.ceil(duration / cut) }, (_, i) => (i === 0 ? null : <Flash key={i} at={i * cut} strength={0.18} decay={0.12} />))}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        {lines.map((l, i) => (
          <Text
            key={i}
            text={l.text}
            size={size}
            move="Impact"
            at={l.at}
            align="center"
            tracking="tight"
            color={l.accent ? color.signal : color.ice}
            chroma={t < l.at ? 0 : 10 * Math.exp(-(t - l.at) * 8)}
            upper
            lineHeight={1.0}
            style={{ textShadow: `0 ${8 * unit}px ${30 * unit}px rgba(0,0,0,0.6)` }}
          />
        ))}
      </AbsoluteFill>
      {lines.map((l, i) => (
        <Flash key={`f${i}`} at={l.at} strength={0.75} decay={0.22} />
      ))}
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(t, [0, 0.12], [1, 0], { extrapolateRight: 'clamp' }) }} />
    </AbsoluteFill>
  );
};
