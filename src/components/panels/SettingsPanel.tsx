'use client';

import {
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Gauge,
  Radar,
  Cog,
  Map as MapIcon,
} from 'lucide-react';
import { useRoverStore } from '@/store/roverStore';
import type { ControlMode, EnvironmentPreset } from '@/types/rover';

const ENV_OPTIONS: { value: EnvironmentPreset; label: string }[] = [
  { value: 'room', label: 'Room' },
  { value: 'maze', label: 'Maze' },
  { value: 'open', label: 'Open' },
  { value: 'surveillance', label: 'Surveillance' },
];

export function SettingsPanel() {
  const settings = useRoverStore((s) => s.settings);
  const update = useRoverStore((s) => s.updateSettings);

  return (
    <div className="bg-rover-panel rounded-md p-3 text-xs">
      <div className="flex items-center gap-2 mb-3">
        <Cog size={14} className="text-zinc-400" />
        <h3 className="text-xs font-semibold text-zinc-200 tracking-wide">
          Settings
        </h3>
      </div>

      <div className="space-y-3">
        {/* Mode */}
        <div>
          <label className="text-[11px] text-zinc-400 flex items-center gap-1.5 mb-1">
            <Gauge size={11} /> Mode
          </label>
          <div className="grid grid-cols-2 gap-1">
            {(['manual', 'auto'] as ControlMode[]).map((m) => (
              <button
                key={m}
                onClick={() => update({ mode: m })}
                className={`px-2 py-1.5 rounded text-[11px] font-semibold ${
                  settings.mode === m
                    ? 'bg-sky-500 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                {m === 'manual' ? 'Manual' : 'Auto-nav (A*)'}
              </button>
            ))}
          </div>
          {settings.mode === 'auto' && (
            <p className="text-[10px] text-zinc-500 mt-1 italic">
              Click the floor in the 3D view to set a target.
            </p>
          )}
        </div>

        {/* Environment */}
        <div>
          <label className="text-[11px] text-zinc-400 flex items-center gap-1.5 mb-1">
            <MapIcon size={11} /> Environment
          </label>
          <div className="grid grid-cols-2 gap-1">
            {ENV_OPTIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => update({ environment: o.value })}
                className={`px-2 py-1.5 rounded text-[11px] ${
                  settings.environment === o.value
                    ? 'bg-amber-500 text-zinc-900 font-semibold'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <Divider />

        <Slider
          label="Detection bubble"
          icon={<Radar size={11} />}
          value={settings.bubbleRadius}
          min={0.5}
          max={6}
          step={0.1}
          unit="m"
          onChange={(v) => update({ bubbleRadius: v })}
        />
        <Slider
          label="LiDAR azimuth lines"
          value={settings.lidarLines}
          min={16}
          max={180}
          step={2}
          unit=""
          onChange={(v) => update({ lidarLines: Math.round(v) })}
        />
        <Slider
          label="LiDAR vertical layers"
          value={settings.lidarLayers}
          min={1}
          max={8}
          step={1}
          unit=""
          onChange={(v) => update({ lidarLayers: Math.round(v) })}
        />
        <Slider
          label="LiDAR range"
          value={settings.lidarRange}
          min={3}
          max={14}
          step={0.5}
          unit="m"
          onChange={(v) => update({ lidarRange: v })}
        />
        <Slider
          label="Ultrasonic range"
          value={settings.ultrasonicRange}
          min={1}
          max={10}
          step={0.5}
          unit="m"
          onChange={(v) => update({ ultrasonicRange: v })}
        />
        <Slider
          label="Refresh interval"
          value={settings.refreshInterval}
          min={0.5}
          max={10}
          step={0.5}
          unit="s"
          onChange={(v) => update({ refreshInterval: v })}
        />

        <Divider />

        {/* Toggles */}
        <Toggle
          label="Buzzer"
          on={settings.buzzerEnabled}
          OnIcon={Volume2}
          OffIcon={VolumeX}
          onClick={() =>
            update({ buzzerEnabled: !settings.buzzerEnabled })
          }
        />
        <Toggle
          label="Detection bubble overlay"
          on={settings.showBubble}
          OnIcon={Eye}
          OffIcon={EyeOff}
          onClick={() => update({ showBubble: !settings.showBubble })}
        />
        <Toggle
          label="Ultrasonic cone overlay"
          on={settings.showUltrasonicCone}
          OnIcon={Eye}
          OffIcon={EyeOff}
          onClick={() =>
            update({ showUltrasonicCone: !settings.showUltrasonicCone })
          }
        />
        <Toggle
          label="LiDAR point cloud"
          on={settings.showLidarPoints}
          OnIcon={Eye}
          OffIcon={EyeOff}
          onClick={() =>
            update({ showLidarPoints: !settings.showLidarPoints })
          }
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div className="border-t border-zinc-800" />;
}

interface SliderProps {
  label: string;
  icon?: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}

function Slider({
  label,
  icon,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: SliderProps) {
  return (
    <div>
      <label className="flex items-center justify-between mb-1 text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5">
          {icon}
          {label}
        </span>
        <span className="font-mono text-zinc-200">
          {Number.isInteger(step)
            ? value.toFixed(0)
            : value.toFixed(1)}
          {unit && ` ${unit}`}
        </span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-amber-500"
      />
    </div>
  );
}

interface ToggleProps {
  label: string;
  on: boolean;
  OnIcon: typeof Eye;
  OffIcon: typeof Eye;
  onClick: () => void;
}

function Toggle({ label, on, OnIcon, OffIcon, onClick }: ToggleProps) {
  const Icon = on ? OnIcon : OffIcon;
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-[11px] ${
        on
          ? 'bg-zinc-800 text-zinc-200'
          : 'bg-zinc-900 text-zinc-500'
      } hover:bg-zinc-700`}
    >
      <span>{label}</span>
      <Icon size={12} className={on ? 'text-emerald-400' : 'text-zinc-600'} />
    </button>
  );
}
