'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ControlPad } from '@/components/controls/ControlPad';
import { DataLogger } from '@/components/panels/DataLogger';
import { LiDARRadar } from '@/components/panels/LiDARRadar';
import { SettingsPanel } from '@/components/panels/SettingsPanel';
import { StatusBar } from '@/components/panels/StatusBar';
import { useKeyboard } from '@/hooks/useKeyboard';
import { useDataLog } from '@/hooks/useDataLog';
import { useBuzzer } from '@/hooks/useBuzzer';
import { ChevronRight, ChevronLeft, Info, X } from 'lucide-react';

/** Three.js cannot run on the server — load entirely in the browser. */
const Scene = dynamic(
  () => import('@/components/scene/Scene').then((m) => ({ default: m.Scene })),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 bg-rover-bg flex items-center justify-center">
        <span className="text-zinc-600 font-mono text-xs animate-pulse">
          Loading 3D scene…
        </span>
      </div>
    ),
  }
);

export default function HomePage() {
  useKeyboard();
  useDataLog();
  useBuzzer();

  const [panelOpen, setPanelOpen] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col bg-rover-bg text-zinc-100 overflow-hidden">
      <StatusBar />

      <div className="flex-1 relative flex min-h-0">
        {/* 3D scene fills remaining space */}
        <main className="flex-1 relative min-w-0 flex flex-col">
          <Scene />

          {/* About / paper-credits floating button */}
          <button
            onClick={() => setAboutOpen(true)}
            className="absolute top-3 left-3 bg-rover-panel/80 backdrop-blur border border-zinc-700 rounded p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-rover-panel"
            title="About this simulator"
          >
            <Info size={14} />
          </button>

          {/* Control pad — bottom-left, mirrors Fig. 4 placement */}
          <div className="absolute left-3 bottom-3 z-20">
            <ControlPad />
          </div>

          {/* Help text */}
          <div className="absolute right-3 bottom-3 text-[10px] text-zinc-500 bg-rover-panel/60 backdrop-blur px-2 py-1 rounded font-mono pointer-events-none">
            WASD / arrows · drag to orbit · scroll to zoom
          </div>

          {/* Toggle panel button */}
          <button
            onClick={() => setPanelOpen(!panelOpen)}
            className="absolute top-3 right-3 bg-rover-panel/80 backdrop-blur border border-zinc-700 rounded p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-rover-panel z-20"
            title={panelOpen ? 'Collapse panels' : 'Expand panels'}
          >
            {panelOpen ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </main>

        {/* Right side panels */}
        <aside
          className={`bg-rover-bg border-l border-zinc-800 flex-shrink-0 overflow-y-auto transition-all duration-200 ${
            panelOpen ? 'w-[300px]' : 'w-0'
          }`}
        >
          <div className="p-3 space-y-3 w-[300px]">
            <DataLogger />
            <LiDARRadar />
            <SettingsPanel />

            <footer className="text-[10px] text-zinc-600 leading-relaxed pt-2 border-t border-zinc-800">
              Web simulator of the{' '}
              <span className="text-zinc-400">Smart Rover</span> paper
              <br />
              <span className="text-zinc-500">
                Immanuel Varghuese Koshy · Sabyasachi Mohanty · Anshita Bala
              </span>
              <br />
              Faculty: Prof. S. Sundar
            </footer>
          </div>
        </aside>
      </div>

      {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} />}
    </div>
  );
}

function AboutModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-rover-panel border border-zinc-700 rounded-lg max-w-lg w-full p-5 text-sm text-zinc-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-3">
          <h2 className="text-base font-bold text-zinc-100">
            About this simulator
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-100">
            <X size={16} />
          </button>
        </div>
        <p className="mb-3">
          A browser-based digital twin of the{' '}
          <strong className="text-zinc-100">Smart Rover</strong> hardware project
          from VIT (SENSE, ECE3001 — Microcontroller and Its Applications).
        </p>
        <ul className="space-y-1.5 text-[12px] mb-3 text-zinc-400">
          <li>
            <strong className="text-zinc-200">Ultrasonic sensor</strong> —
            front-facing distance probe, visualised as a cyan cone.
          </li>
          <li>
            <strong className="text-zinc-200">3D LiDAR</strong> — 360° scan
            generating a live point cloud + 2D radar projection.
          </li>
          <li>
            <strong className="text-zinc-200">Detection bubble + buzzer</strong>{' '}
            — alerts when an obstacle enters the configurable radius.
          </li>
          <li>
            <strong className="text-zinc-200">ESP8266 Data Logger</strong> —
            time / distance / angle table, refreshed on the configured interval.
          </li>
          <li>
            <strong className="text-zinc-200">D-pad app</strong> —
            8-directional controls matching the paper&apos;s Android app screenshot.
          </li>
          <li>
            <strong className="text-zinc-200">Auto-nav (Future Scope)</strong>{' '}
            — A* pathfinding around obstacles.
          </li>
        </ul>
        <p className="text-[11px] text-zinc-500 leading-relaxed">
          Authors: Immanuel Varghuese Koshy (20BEC0315), Sabyasachi Mohanty
          (20BEC0401), Anshita Bala (20BEC0613). Faculty in-charge: Prof. S.
          Sundar.
        </p>
      </div>
    </div>
  );
}
