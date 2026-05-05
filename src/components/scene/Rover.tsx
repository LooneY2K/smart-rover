'use client';

import { useRef, forwardRef, useImperativeHandle } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRoverStore } from '@/store/roverStore';
import type { Direction } from '@/types/rover';

export interface RoverHandle {
  group: THREE.Group | null;
}

const FORWARD_VEL = 3.5; // m/s
const ROT_VEL = 1.8;     // rad/s
const RAD_TO_DEG = 180 / Math.PI;

function velocityFor(dir: Direction): { fwd: number; rot: number } {
  switch (dir) {
    case 'forward':         return { fwd: 1, rot: 0 };
    case 'backward':        return { fwd: -1, rot: 0 };
    case 'left':            return { fwd: 0, rot: 1 };
    case 'right':           return { fwd: 0, rot: -1 };
    case 'forward-left':    return { fwd: 0.85, rot: 0.6 };
    case 'forward-right':   return { fwd: 0.85, rot: -0.6 };
    case 'backward-left':   return { fwd: -0.85, rot: -0.6 };
    case 'backward-right':  return { fwd: -0.85, rot: 0.6 };
    default:                return { fwd: 0, rot: 0 };
  }
}

/** Rover model + kinematic motion. The rover's transform is the source of
 * truth for every sensor — they all read from the rover group's position
 * and rotation each frame. */
export const Rover = forwardRef<RoverHandle>(function Rover(_, ref) {
  const groupRef = useRef<THREE.Group>(null!);
  const wheelsRef = useRef<THREE.Group[]>([]);
  const lidarPuckRef = useRef<THREE.Group>(null!);

  useImperativeHandle(
    ref,
    () => ({ group: groupRef.current }),
    []
  );

  useFrame((_state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const { direction, settings, setPose } = useRoverStore.getState();
    const { fwd, rot } = velocityFor(direction);
    const speed = settings.speed;

    // Rotate
    g.rotation.y += rot * ROT_VEL * speed * delta;

    // Translate along local +Z (model "front")
    const v = fwd * FORWARD_VEL * speed * delta;
    const dx = Math.sin(g.rotation.y) * v;
    const dz = Math.cos(g.rotation.y) * v;
    g.position.x += dx;
    g.position.z += dz;

    // Clamp inside ~12m room boundary so rover never tunnels out
    g.position.x = Math.max(-11.4, Math.min(11.4, g.position.x));
    g.position.z = Math.max(-11.4, Math.min(11.4, g.position.z));
    g.position.y = 0.3;

    // Animate wheels
    const wheelSpin = (fwd * speed * 8) * delta;
    wheelsRef.current.forEach((w) => {
      if (w) w.rotation.x += wheelSpin;
    });

    // Spin LiDAR puck
    if (lidarPuckRef.current) {
      lidarPuckRef.current.rotation.y += delta * 6;
    }

    setPose(
      [g.position.x, g.position.y, g.position.z],
      g.rotation.y * RAD_TO_DEG
    );
  });

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      {/* Chassis */}
      <mesh castShadow receiveShadow position={[0, 0.18, 0]}>
        <boxGeometry args={[1.0, 0.28, 1.4]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.6} metalness={0.2} />
      </mesh>
      {/* Top deck — cardboard box like Fig. 5 */}
      <mesh castShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[0.78, 0.4, 1.0]} />
        <meshStandardMaterial color="#a3865c" roughness={0.95} />
      </mesh>
      {/* LiDAR puck (matches the round black unit on top of Fig. 5 hardware) */}
      <group ref={lidarPuckRef} position={[0, 0.78, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.3} />
        </mesh>
        {/* Sensor band */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.225, 0.225, 0.04, 24]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.5}
          />
        </mesh>
        {/* "Beam emitter" notch */}
        <mesh position={[0.21, 0.02, 0]}>
          <boxGeometry args={[0.04, 0.05, 0.05]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Ultrasonic "eyes" up front */}
      <group position={[0, 0.3, 0.72]}>
        <mesh position={[-0.18, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.06, 16]} />
          <meshStandardMaterial color="#9ca3af" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0.18, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.06, 16]} />
          <meshStandardMaterial color="#9ca3af" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* Wheels */}
      {[
        [-0.55, 0, 0.5],
        [0.55, 0, 0.5],
        [-0.55, 0, -0.5],
        [0.55, 0, -0.5],
      ].map(([x, y, z], i) => (
        <group
          key={i}
          ref={(g) => {
            if (g) wheelsRef.current[i] = g;
          }}
          position={[x, y, z]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <mesh castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.18, 18]} />
            <meshStandardMaterial color="#111827" roughness={0.9} />
          </mesh>
          {/* Hub */}
          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.19, 12]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.4} metalness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Direction marker (small headlight) */}
      <mesh position={[0, 0.3, 0.85]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#fef08a"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
});
