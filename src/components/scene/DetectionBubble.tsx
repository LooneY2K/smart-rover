'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRoverStore } from '@/store/roverStore';
import type { RoverHandle } from './Rover';

interface Props {
  roverRef: React.RefObject<RoverHandle | null>;
}

/** Wireframe sphere around the rover. Obstacles inside it trigger the buzzer.
 * Paper: "Arduino and LiDAR combined together help form a bubble of detection
 * which alarms the user if any foreign body crosses in it." */
export function DetectionBubble({ roverRef }: Props) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(() => {
    const r = roverRef.current?.group;
    const m = ref.current;
    if (!r || !m) return;
    const { settings, inBubble } = useRoverStore.getState();
    if (!settings.showBubble) {
      m.visible = false;
      return;
    }
    m.visible = true;
    m.position.set(r.position.x, 0.5, r.position.z);
    m.scale.setScalar(settings.bubbleRadius);
    const mat = m.material as THREE.MeshBasicMaterial;
    mat.color.set(inBubble ? '#ef4444' : '#22d3ee');
    mat.opacity = inBubble ? 0.32 : 0.18;
  });

  return (
    <mesh ref={ref} renderOrder={3}>
      <sphereGeometry args={[1, 24, 16]} />
      <meshBasicMaterial
        color="#22d3ee"
        wireframe
        transparent
        opacity={0.18}
        depthWrite={false}
      />
    </mesh>
  );
}
