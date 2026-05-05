'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment as DreiEnv, Stats } from '@react-three/drei';
import * as THREE from 'three';
import { Environment } from './Environment';
import { Rover, type RoverHandle } from './Rover';
import { UltrasonicCone } from './UltrasonicCone';
import { LiDARVisual } from './LiDARVisual';
import { DetectionBubble } from './DetectionBubble';
import { AutoNav } from './AutoNav';

interface Props {
  showStats?: boolean;
}

export function Scene({ showStats = false }: Props) {
  const roverRef = useRef<RoverHandle | null>(null);
  const sceneRef = useRef<THREE.Object3D | null>(null);

  return (
    <Canvas
      shadows
      camera={{ position: [6, 6, 8], fov: 55 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#050810']} />
      <fog attach="fog" args={['#050810', 14, 28]} />

      <Suspense fallback={null}>
        <DreiEnv preset="night" />
      </Suspense>

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[6, 10, 4]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />
      <hemisphereLight args={['#3b82f6', '#0a0e1a', 0.25]} />

      <group ref={sceneRef as React.RefObject<THREE.Group>}>
        <Environment />
        <Rover ref={roverRef} />
      </group>

      <UltrasonicCone roverRef={roverRef} sceneRef={sceneRef} />
      <LiDARVisual roverRef={roverRef} sceneRef={sceneRef} />
      <DetectionBubble roverRef={roverRef} />
      <AutoNav roverRef={roverRef} />

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={3}
        maxDistance={22}
        maxPolarAngle={Math.PI / 2 - 0.05}
      />
      {showStats && <Stats />}
    </Canvas>
  );
}
