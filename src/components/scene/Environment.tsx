'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { useRoverStore } from '@/store/roverStore';
import type { EnvironmentPreset } from '@/types/rover';

interface ObstacleSpec {
  pos: [number, number, number];
  size: [number, number, number];
  color?: string;
}

const PRESETS: Record<EnvironmentPreset, ObstacleSpec[]> = {
  room: [
    // Walls (closed room, 24 x 24)
    { pos: [0, 1, 12], size: [24, 2, 0.4], color: '#1f2937' },
    { pos: [0, 1, -12], size: [24, 2, 0.4], color: '#1f2937' },
    { pos: [12, 1, 0], size: [0.4, 2, 24], color: '#1f2937' },
    { pos: [-12, 1, 0], size: [0.4, 2, 24], color: '#1f2937' },
    // A few obstacles inside
    { pos: [4, 0.6, 3], size: [1.2, 1.2, 1.2], color: '#374151' },
    { pos: [-3, 0.6, -4], size: [2, 1.2, 0.8], color: '#374151' },
    { pos: [-5, 0.6, 5], size: [1, 1.2, 1], color: '#374151' },
    { pos: [6, 0.6, -6], size: [0.8, 1.2, 2.4], color: '#374151' },
  ],
  maze: [
    { pos: [0, 1, 12], size: [24, 2, 0.4], color: '#1f2937' },
    { pos: [0, 1, -12], size: [24, 2, 0.4], color: '#1f2937' },
    { pos: [12, 1, 0], size: [0.4, 2, 24], color: '#1f2937' },
    { pos: [-12, 1, 0], size: [0.4, 2, 24], color: '#1f2937' },
    // Maze walls
    { pos: [-6, 0.8, 4], size: [0.4, 1.6, 8], color: '#374151' },
    { pos: [-2, 0.8, 0], size: [8, 1.6, 0.4], color: '#374151' },
    { pos: [2, 0.8, -4], size: [0.4, 1.6, 8], color: '#374151' },
    { pos: [6, 0.8, 4], size: [8, 1.6, 0.4], color: '#374151' },
    { pos: [-4, 0.8, -6], size: [4, 1.6, 0.4], color: '#374151' },
    { pos: [8, 0.8, -8], size: [0.4, 1.6, 4], color: '#374151' },
  ],
  open: [
    { pos: [5, 0.5, 5], size: [1, 1, 1], color: '#374151' },
    { pos: [-7, 0.5, 3], size: [1.4, 1, 1.4], color: '#374151' },
    { pos: [3, 0.5, -8], size: [1, 1, 1], color: '#374151' },
    { pos: [-4, 0.5, -6], size: [0.8, 1, 0.8], color: '#374151' },
    { pos: [9, 0.5, 0], size: [1, 1, 1], color: '#374151' },
    { pos: [0, 0.5, 9], size: [1.6, 1, 1.6], color: '#374151' },
  ],
  surveillance: [
    // Boundary
    { pos: [0, 1, 12], size: [24, 2, 0.4], color: '#1f2937' },
    { pos: [0, 1, -12], size: [24, 2, 0.4], color: '#1f2937' },
    { pos: [12, 1, 0], size: [0.4, 2, 24], color: '#1f2937' },
    { pos: [-12, 1, 0], size: [0.4, 2, 24], color: '#1f2937' },
    // "Buildings" patrol scenario (paper [3] Smart Surveillance Rover)
    { pos: [5, 1.5, 5], size: [3, 3, 3], color: '#27303f' },
    { pos: [-6, 1.5, -5], size: [4, 3, 2], color: '#27303f' },
    { pos: [-5, 1.5, 6], size: [2, 3, 3], color: '#27303f' },
    { pos: [7, 1.5, -6], size: [2, 3, 3], color: '#27303f' },
  ],
};

export function getObstacles(preset: EnvironmentPreset) {
  return PRESETS[preset];
}

export function Environment() {
  const preset = useRoverStore((s) => s.settings.environment);
  const obstacles = useMemo(() => getObstacles(preset), [preset]);

  return (
    <group>
      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        name="floor"
      >
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Grid overlay */}
      <gridHelper
        args={[24, 24, '#1f2937', '#111827']}
        position={[0, 0.001, 0]}
      />

      {/* Obstacles + walls */}
      {obstacles.map((o, i) => (
        <mesh
          key={i}
          position={o.pos}
          castShadow
          receiveShadow
          userData={{ obstacle: true }}
        >
          <boxGeometry args={o.size} />
          <meshStandardMaterial
            color={o.color ?? '#374151'}
            roughness={0.85}
            metalness={0.05}
          />
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(...o.size)]} />
            <lineBasicMaterial color="#475569" />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}
