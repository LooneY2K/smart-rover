export type Direction =
  | 'forward'
  | 'backward'
  | 'left'
  | 'right'
  | 'forward-left'
  | 'forward-right'
  | 'backward-left'
  | 'backward-right'
  | 'stop';

export type EnvironmentPreset = 'room' | 'maze' | 'open' | 'surveillance';

export type ControlMode = 'manual' | 'auto';

export interface SensorReading {
  distance: number; // metres (ultrasonic, front)
  angle: number;    // degrees (heading of rover, 0–360)
}

export interface DataLogRow {
  id: number;
  time: string;     // HH:MM:SS AM/PM (matches paper Fig. 3)
  distance: number; // cm (matches paper Fig. 3 column)
  angle: number;    // degrees
}

export interface LiDARPoint {
  x: number;
  y: number;
  z: number;
  /** distance in metres from rover */
  d: number;
  /** azimuth angle in degrees (0–360) */
  azimuth: number;
}

export interface RoverSettings {
  /** detection bubble radius in metres */
  bubbleRadius: number;
  /** number of LiDAR scan lines per sweep (azimuth resolution) */
  lidarLines: number;
  /** vertical layers (mimics 3D LiDAR — line count factor) */
  lidarLayers: number;
  /** LiDAR max range, metres */
  lidarRange: number;
  /** ultrasonic max range, metres */
  ultrasonicRange: number;
  /** data-logger refresh interval (seconds) — matches paper "5 second" loop */
  refreshInterval: number;
  /** buzzer enabled */
  buzzerEnabled: boolean;
  /** show detection bubble wireframe */
  showBubble: boolean;
  /** show ultrasonic cone */
  showUltrasonicCone: boolean;
  /** show LiDAR point cloud */
  showLidarPoints: boolean;
  /** environment preset */
  environment: EnvironmentPreset;
  /** control mode */
  mode: ControlMode;
  /** rover speed multiplier (slider) */
  speed: number;
}
