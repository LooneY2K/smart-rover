import { create } from 'zustand';
import type {
  ControlMode,
  DataLogRow,
  Direction,
  EnvironmentPreset,
  LiDARPoint,
  RoverSettings,
} from '@/types/rover';

interface RoverState {
  // Live state
  position: [number, number, number];
  heading: number; // degrees, 0 = +Z forward
  direction: Direction;
  ultrasonicDistance: number; // metres, Infinity if no hit
  lidarPoints: LiDARPoint[];
  inBubble: boolean;
  log: DataLogRow[];
  autoTarget: [number, number] | null; // x,z in world space (auto-nav)
  connected: boolean;

  // Settings (mutable)
  settings: RoverSettings;

  // Actions
  setDirection: (d: Direction) => void;
  setPose: (pos: [number, number, number], heading: number) => void;
  setUltrasonic: (distance: number) => void;
  setLidarPoints: (pts: LiDARPoint[]) => void;
  setInBubble: (v: boolean) => void;
  pushLogRow: (row: Omit<DataLogRow, 'id'>) => void;
  clearLog: () => void;
  setAutoTarget: (t: [number, number] | null) => void;
  updateSettings: (patch: Partial<RoverSettings>) => void;
  setEnvironment: (env: EnvironmentPreset) => void;
  setMode: (mode: ControlMode) => void;
}

const DEFAULT_SETTINGS: RoverSettings = {
  bubbleRadius: 1.5,
  lidarLines: 90,
  lidarLayers: 6,
  lidarRange: 10,
  ultrasonicRange: 6,
  refreshInterval: 5,
  buzzerEnabled: true,
  showBubble: true,
  showUltrasonicCone: true,
  showLidarPoints: true,
  environment: 'room',
  mode: 'manual',
  speed: 0.6,
};

export const useRoverStore = create<RoverState>((set) => ({
  position: [0, 0.3, 0],
  heading: 0,
  direction: 'stop',
  ultrasonicDistance: Infinity,
  lidarPoints: [],
  inBubble: false,
  log: [],
  autoTarget: null,
  connected: true,
  settings: DEFAULT_SETTINGS,

  setDirection: (d) => set({ direction: d }),
  setPose: (position, heading) => set({ position, heading }),
  setUltrasonic: (ultrasonicDistance) => set({ ultrasonicDistance }),
  setLidarPoints: (lidarPoints) => set({ lidarPoints }),
  setInBubble: (inBubble) => set({ inBubble }),
  pushLogRow: (row) =>
    set((s) => {
      const id = s.log.length === 0 ? 1 : s.log[0].id + 1;
      const next = [{ ...row, id }, ...s.log];
      // cap at 200 rows so the panel stays performant
      return { log: next.slice(0, 200) };
    }),
  clearLog: () => set({ log: [] }),
  setAutoTarget: (autoTarget) => set({ autoTarget }),
  updateSettings: (patch) =>
    set((s) => ({ settings: { ...s.settings, ...patch } })),
  setEnvironment: (env) =>
    set((s) => ({ settings: { ...s.settings, environment: env } })),
  setMode: (mode) =>
    set((s) => ({ settings: { ...s.settings, mode } })),
}));
