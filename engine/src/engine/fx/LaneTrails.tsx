import React from 'react';
import { useScene } from '../scene/useScene';
import { useCanvas } from './useCanvas';

/**
 * Glowing trails running down lanes in true perspective (same projection
 * as LaneRopes). Used as "two people, side by side" in campaign art.
 * `progress` 0..1 draws the trails from the camera toward the horizon.
 */
export const LaneTrails: React.FC<{
  trails: { x: number; rgb: string }[];
  horizon?: number;
  camHeight?: number;
  progress?: number;
  width?: number;
}> = ({ trails, horizon = 0.36, camHeight = 0.9, progress = 1, width: lineW = 0.32 }) => {
  const { width, height } = useScene();
  const ref = useCanvas(
    width,
    height,
    (ctx, w, h) => {
      const f = w * 0.9;
      const hy = h * horizon;
      const cx = w / 2;
      const near = 0.55;
      const far = near + (60 - near) * Math.max(0, Math.min(1, progress));
      ctx.globalCompositeOperation = 'lighter';
      for (const t of trails) {
        const steps = 120;
        for (let i = 0; i < steps; i++) {
          const z0 = near * Math.pow(far / near, i / steps);
          const z1 = near * Math.pow(far / near, (i + 1) / steps);
          const fade = Math.exp(-z0 / 18);
          const p = (X: number, z: number): [number, number] => [cx + (X * f) / z, hy + (camHeight * f) / z];
          for (const [k, a] of [
            [3.2, 0.1],
            [1.6, 0.22],
            [0.55, 0.9],
          ] as const) {
            const half = (lineW * k) / 2;
            const a0 = p(t.x - half, z0);
            const b0 = p(t.x + half, z0);
            const a1 = p(t.x - half, z1);
            const b1 = p(t.x + half, z1);
            ctx.fillStyle = `rgba(${t.rgb},${a * fade})`;
            ctx.beginPath();
            ctx.moveTo(a0[0], a0[1]);
            ctx.lineTo(b0[0], b0[1]);
            ctx.lineTo(b1[0], b1[1]);
            ctx.lineTo(a1[0], a1[1]);
            ctx.closePath();
            ctx.fill();
          }
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    },
    [trails.map((t) => t.x + t.rgb).join('|'), horizon, camHeight, progress, lineW],
  );
  return <canvas ref={ref} width={width} height={height} style={{ position: 'absolute', inset: 0 }} />;
};
