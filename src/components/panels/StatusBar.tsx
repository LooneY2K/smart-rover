'use client';

import { Wifi, WifiOff, Radio, AlertTriangle } from 'lucide-react';
import { useRoverStore } from '@/store/roverStore';
import { metresToCm, wrap360 } from '@/lib/sensorMath';

/** Top status bar: title, WiFi connection, IP, sensor summary, alert state.
 * Mirrors the paper's framing — the rover hosts a webpage at 192.168.4.1. */
export function StatusBar() {
  const connected = useRoverStore((s) => s.connected);
  const ultrasonicDistance = useRoverStore((s) => s.ultrasonicDistance);
  const heading = useRoverStore((s) => s.heading);
  const inBubble = useRoverStore((s) => s.inBubble);
  const lidarPts = useRoverStore((s) => s.lidarPoints.length);
  const mode = useRoverStore((s) => s.settings.mode);

  return (
    <header className="bg-rover-panel border-b border-zinc-800 px-4 py-2 flex items-center justify-between gap-4 z-10">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-rover-accent/20 border border-rover-accent flex items-center justify-center">
            <Radio size={14} className="text-rover-accent" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="text-sm font-bold tracking-wider text-zinc-100">
              SMART ROVER
            </div>
            <div className="text-[10px] text-zinc-500 truncate">
              VIT · SENSE · ECE3001 — Microcontroller and Its Applications
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-4 text-xs">
        <Stat
          label="Distance"
          value={
            isFinite(ultrasonicDistance)
              ? `${metresToCm(ultrasonicDistance)} cm`
              : '—'
          }
        />
        <Stat label="Heading" value={`${Math.round(wrap360(heading + 180))}°`} />
        <Stat label="LiDAR" value={`${lidarPts} pts`} />
        <Stat
          label="Mode"
          value={mode === 'manual' ? 'Manual' : 'Auto'}
          accent={mode === 'auto' ? 'amber' : 'sky'}
        />
      </div>

      <div className="flex items-center gap-2">
        {inBubble && (
          <div className="flex items-center gap-1.5 bg-rover-accent/15 text-rover-accent border border-rover-accent/40 px-2 py-1 rounded text-[11px] font-semibold">
            <AlertTriangle size={12} className="pulse-dot" />
            OBSTACLE
          </div>
        )}
        <div
          className={`flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-mono border ${
            connected
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-zinc-700 text-zinc-400 border-zinc-600'
          }`}
        >
          {connected ? (
            <>
              <Wifi size={12} />
              <span className="hidden sm:inline">NodeMCU_Car</span>
              <span className="text-zinc-300/80">192.168.4.1</span>
              <span className="pulse-dot text-emerald-400">●</span>
            </>
          ) : (
            <>
              <WifiOff size={12} />
              <span>offline</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

interface StatProps {
  label: string;
  value: string;
  accent?: 'sky' | 'amber';
}
function Stat({ label, value, accent }: StatProps) {
  const colour =
    accent === 'amber'
      ? 'text-amber-400'
      : accent === 'sky'
      ? 'text-sky-400'
      : 'text-zinc-200';
  return (
    <div className="flex flex-col leading-tight">
      <span className="text-[9px] uppercase tracking-wider text-zinc-500">
        {label}
      </span>
      <span className={`font-mono ${colour}`}>{value}</span>
    </div>
  );
}
