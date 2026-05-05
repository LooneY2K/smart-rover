'use client';

import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useRoverStore } from '@/store/roverStore';
import type { LiDARPoint } from '@/types/rover';
import type { RoverHandle } from './Rover';

interface Props {
  roverRef: React.RefObject<RoverHandle | null>;
  sceneRef: React.RefObject<THREE.Object3D | null>;
}

const RAY = new THREE.Raycaster();
const ORIGIN = new THREE.Vector3();
const DIR = new THREE.Vector3();
const TMP = new THREE.Vector3();

/**
 * 3D LiDAR — fires N raycasters in a fan around the rover, across L vertical
 * layers. Generates a point cloud (paper: "LiDAR creates a 3-dimensional
 * spatial map of its surroundings"). Configurable line count + layers map to
 * the paper's mentioned LiDAR factors (Line count, Sampling Frequency).
 */
export function LiDARVisual({ roverRef, sceneRef }: Props) {
  const pointsRef = useRef<THREE.Points>(null!);
  const sweepRef = useRef<THREE.Mesh>(null!);
  const sweepPhase = useRef(0);

  // Allocate up to N*L points; resized by hiding extras
  const MAX_POINTS = 90 * 8;
  const positions = useMemo(() => new Float32Array(MAX_POINTS * 3), []);
  const colors = useMemo(() => new Float32Array(MAX_POINTS * 3), []);

  useEffect(() => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setDrawRange(0, 0);
  }, [positions, colors]);

  useFrame((_state, delta) => {
    const r = roverRef.current?.group;
    const scene = sceneRef.current;
    if (!r || !scene) return;
    const { settings, setLidarPoints, setInBubble } =
      useRoverStore.getState();

    const N = Math.max(8, Math.min(180, settings.lidarLines));
    const L = Math.max(1, Math.min(8, settings.lidarLayers));
    const range = settings.lidarRange;
    const bubble = settings.bubbleRadius;

    r.getWorldPosition(ORIGIN);
    ORIGIN.y = 0.78; // LiDAR puck height

    // Gather targets
    const targets: THREE.Object3D[] = [];
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh && o.userData.obstacle) targets.push(o);
    });

    let writeIdx = 0;
    const cloud: LiDARPoint[] = [];
    let minDist = Infinity;
    const heading = r.rotation.y;

    for (let i = 0; i < N; i++) {
      const az = (i / N) * Math.PI * 2; // 0..2π
      for (let j = 0; j < L; j++) {
        // tilt across +/- ~12° for 3D effect
        const tilt = ((j / Math.max(1, L - 1)) - 0.5) * 0.42;
        DIR.set(Math.sin(az), Math.sin(tilt), Math.cos(az)).normalize();
        RAY.set(ORIGIN, DIR);
        RAY.far = range;
        const hits = RAY.intersectObjects(targets, false);
        if (hits.length === 0) continue;
        const hit = hits[0];
        const p = hit.point;

        positions[writeIdx * 3] = p.x;
        positions[writeIdx * 3 + 1] = p.y;
        positions[writeIdx * 3 + 2] = p.z;

        // Colour: red near, fading to magenta at range
        const t = Math.min(1, hit.distance / range);
        const col = TMP.set(1, 0.2 + 0.5 * t, 0.2 + 0.6 * t);
        colors[writeIdx * 3] = col.x;
        colors[writeIdx * 3 + 1] = col.y;
        colors[writeIdx * 3 + 2] = col.z;
        writeIdx++;

        if (hit.distance < minDist) minDist = hit.distance;

        // azimuth in world space, then re-express relative to rover heading
        const relAz =
          (((az - heading) * 180) / Math.PI + 360) % 360;
        cloud.push({
          x: p.x,
          y: p.y,
          z: p.z,
          d: hit.distance,
          azimuth: relAz,
        });
      }
    }

    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      geo.setDrawRange(0, writeIdx);
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      pointsRef.current.visible = settings.showLidarPoints;
    }

    setLidarPoints(cloud);
    setInBubble(minDist <= bubble);

    // Animated sweep band — purely cosmetic
    sweepPhase.current = (sweepPhase.current + delta * 4) % (Math.PI * 2);
    if (sweepRef.current) {
      sweepRef.current.position.copy(ORIGIN);
      sweepRef.current.rotation.y = sweepPhase.current;
      sweepRef.current.visible = settings.showLidarPoints;
    }
  });

  return (
    <group>
      <points ref={pointsRef} renderOrder={2}>
        <bufferGeometry />
        <pointsMaterial
          size={0.07}
          vertexColors
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>
      {/* Rotating sweep wedge */}
      <mesh ref={sweepRef} renderOrder={1}>
        <ringGeometry args={[0.22, 6, 18, 1, 0, Math.PI / 8]} />
        <meshBasicMaterial
          color="#ef4444"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
