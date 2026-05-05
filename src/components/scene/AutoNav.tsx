'use client';

import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useRoverStore } from '@/store/roverStore';
import {
  aStar,
  gridToWorld,
  worldToGrid,
  type GridPoint,
} from '@/lib/pathfinding';
import { getObstacles } from './Environment';
import type { RoverHandle } from './Rover';

interface Props {
  roverRef: React.RefObject<RoverHandle | null>;
}

const GRID_SIZE = 48;
const CELL_SIZE = 0.5;
const RAD_TO_DEG = 180 / Math.PI;

function buildGrid(env: ReturnType<typeof getObstacles>) {
  const grid: boolean[][] = Array.from({ length: GRID_SIZE }, () =>
    Array<boolean>(GRID_SIZE).fill(false)
  );
  for (const o of env) {
    const [cx, , cz] = o.pos;
    const [sx, , sz] = o.size;
    // Inflate obstacles slightly so the rover doesn't clip walls
    const padX = sx / 2 + 0.4;
    const padZ = sz / 2 + 0.4;
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const [wx, wz] = gridToWorld({ x: gx, y: gy }, CELL_SIZE, GRID_SIZE);
        if (
          wx >= cx - padX &&
          wx <= cx + padX &&
          wz >= cz - padZ &&
          wz <= cz + padZ
        ) {
          grid[gy][gx] = true;
        }
      }
    }
  }
  return grid;
}

/**
 * Auto-navigation overlay. When mode === 'auto' and the user clicks the
 * floor, plans an A* path around obstacles and steers the rover toward each
 * waypoint. Maps to the paper's Future Scope: "We can generate cost maps
 * using pre-made algorithms to make the rover navigate its surroundings."
 */
export function AutoNav({ roverRef }: Props) {
  const { camera, gl, scene } = useThree();
  const target = useRoverStore((s) => s.autoTarget);
  const setAutoTarget = useRoverStore((s) => s.setAutoTarget);
  const setDirection = useRoverStore((s) => s.setDirection);
  const env = useRoverStore((s) => s.settings.environment);
  const mode = useRoverStore((s) => s.settings.mode);

  const pathRef = useRef<GridPoint[]>([]);
  const [linePts, setLinePts] = useState<[number, number, number][]>([]);

  // Click on floor → set target
  useEffect(() => {
    if (mode !== 'auto') {
      pathRef.current = [];
      setDirection('stop');
      return;
    }
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const handler = (e: PointerEvent) => {
      const rect = (e.target as HTMLElement).getBoundingClientRect?.();
      if (!rect) return;
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      ray.setFromCamera(ndc, camera);
      const floor = scene.getObjectByName('floor');
      if (!floor) return;
      const hits = ray.intersectObject(floor);
      if (hits.length === 0) return;
      const p = hits[0].point;
      setAutoTarget([p.x, p.z]);
    };
    gl.domElement.addEventListener('pointerdown', handler);
    return () => gl.domElement.removeEventListener('pointerdown', handler);
  }, [camera, gl, scene, setAutoTarget, setDirection, mode]);

  // When target changes (or env changes), recompute path
  useEffect(() => {
    if (!target || mode !== 'auto') {
      pathRef.current = [];
      return;
    }
    const r = roverRef.current?.group;
    if (!r) return;
    const grid = buildGrid(getObstacles(env));
    const start = worldToGrid(r.position.x, r.position.z, CELL_SIZE, GRID_SIZE);
    const goal = worldToGrid(target[0], target[1], CELL_SIZE, GRID_SIZE);
    const path = aStar(grid, start, goal);
    pathRef.current = path ?? [];
  }, [target, env, mode, roverRef]);

  // Steer rover along path
  useFrame(() => {
    if (mode !== 'auto') return;
    const r = roverRef.current?.group;
    if (!r || pathRef.current.length === 0) {
      setDirection('stop');
      return;
    }
    const next = pathRef.current[0];
    const [tx, tz] = gridToWorld(next, CELL_SIZE, GRID_SIZE);
    const dx = tx - r.position.x;
    const dz = tz - r.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.25) {
      pathRef.current.shift();
      if (pathRef.current.length === 0) {
        setDirection('stop');
        setAutoTarget(null);
      }
      return;
    }
    const desiredHeading = Math.atan2(dx, dz);
    let diff = desiredHeading - r.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const diffDeg = diff * RAD_TO_DEG;
    if (diffDeg > 12) setDirection('forward-left');
    else if (diffDeg < -12) setDirection('forward-right');
    else setDirection('forward');

    // Update line preview
    const pts: [number, number, number][] = [
      [r.position.x, 0.05, r.position.z],
    ];
    for (const p of pathRef.current) {
      const [wx, wz] = gridToWorld(p, CELL_SIZE, GRID_SIZE);
      pts.push([wx, 0.05, wz]);
    }
    setLinePts(pts);
  });

  if (mode !== 'auto') return null;

  return (
    <group>
      {linePts.length > 1 && (
        <Line points={linePts} color="#22d3ee" lineWidth={2} />
      )}
      {target && (
        <mesh position={[target[0], 0.05, target[1]]}>
          <ringGeometry args={[0.25, 0.4, 16]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
      )}
    </group>
  );
}
