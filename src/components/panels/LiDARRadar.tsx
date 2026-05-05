'use client';

import { useEffect, useRef } from 'react';
import { useRoverStore } from '@/store/roverStore';

const SIZE = 240;

/** 2D polar/radar projection of the LiDAR point cloud.
 * Mirrors the right side of Fig. 2 in the paper: a polar grid with detected
 * obstacle silhouettes drawn as red dashed lines. */
export function LiDARRadar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const points = useRoverStore((s) => s.lidarPoints);
  const range = useRoverStore((s) => s.settings.lidarRange);
  const bubble = useRoverStore((s) => s.settings.bubbleRadius);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    cv.width = SIZE * dpr;
    cv.height = SIZE * dpr;
    cv.style.width = `${SIZE}px`;
    cv.style.height = `${SIZE}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, SIZE, SIZE);

    const cx = SIZE / 2;
    const cy = SIZE / 2;
    const radius = SIZE / 2 - 8;
    const scale = radius / range;

    // grid rings
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (radius * i) / 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    // axes
    ctx.beginPath();
    ctx.moveTo(cx, cy - radius);
    ctx.lineTo(cx, cy + radius);
    ctx.moveTo(cx - radius, cy);
    ctx.lineTo(cx + radius, cy);
    ctx.stroke();

    // detection bubble
    ctx.strokeStyle = '#22d3ee';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, bubble * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // rover heading marker
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx - 5, cy + 4);
    ctx.lineTo(cx + 5, cy + 4);
    ctx.closePath();
    ctx.fill();

    // points — relative azimuth where 0° = rover front (up on radar)
    if (points.length > 0) {
      // Group successive points to draw red dashed silhouette like Fig. 2
      ctx.strokeStyle = '#ef4444';
      ctx.fillStyle = '#ef4444';
      ctx.setLineDash([3, 2]);

      const sorted = [...points].sort((a, b) => a.azimuth - b.azimuth);
      ctx.beginPath();
      let started = false;
      let prevAz = -1;
      for (const p of sorted) {
        const r = Math.min(p.d, range) * scale;
        const az = (p.azimuth * Math.PI) / 180;
        const x = cx + r * Math.sin(az);
        const y = cy - r * Math.cos(az);
        const azDelta = p.azimuth - prevAz;
        if (!started || azDelta > 12) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
        prevAz = p.azimuth;
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // dots
      for (const p of sorted) {
        const r = Math.min(p.d, range) * scale;
        const az = (p.azimuth * Math.PI) / 180;
        const x = cx + r * Math.sin(az);
        const y = cy - r * Math.cos(az);
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [points, range, bubble]);

  return (
    <div className="bg-rover-panel rounded-md p-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-zinc-200 tracking-wide">
          LiDAR Spatial Map
        </h3>
        <span className="text-[10px] text-zinc-500">
          {points.length} pts · {range}m range
        </span>
      </div>
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          className="rounded border border-zinc-800 bg-rover-bg"
        />
      </div>
      <div className="mt-1 text-[10px] text-zinc-500 text-center">
        Top-down · 0° = rover front
      </div>
    </div>
  );
}
