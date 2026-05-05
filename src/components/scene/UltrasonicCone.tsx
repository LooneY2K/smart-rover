'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useRoverStore } from '@/store/roverStore';
import type { RoverHandle } from './Rover';

interface Props {
  roverRef: React.RefObject<RoverHandle | null>;
  /** scene root for raycasting against obstacles */
  sceneRef: React.RefObject<THREE.Object3D | null>;
}

const RAY = new THREE.Raycaster();
const FWD = new THREE.Vector3();
const ORIGIN = new THREE.Vector3();
const Q = new THREE.Quaternion();

/** Front-facing ultrasonic distance sensor — matches paper:
 * "An ultrasonic sensor is placed in front of the rover. As the rover keeps
 * moving in its path, as soon as the ultrasonic sensor senses an obstacle in
 * the range of region (distance and angle) specified by us..." */
export function UltrasonicCone({ roverRef, sceneRef }: Props) {
  const coneRef = useRef<THREE.Mesh>(null!);
  const lineRef = useRef<THREE.LineSegments>(null!);

  useFrame(() => {
    const r = roverRef.current?.group;
    const scene = sceneRef.current;
    if (!r || !scene) return;

    const settings = useRoverStore.getState().settings;
    const range = settings.ultrasonicRange;

    r.getWorldQuaternion(Q);
    FWD.set(0, 0, 1).applyQuaternion(Q).normalize();
    r.getWorldPosition(ORIGIN);
    ORIGIN.y = 0.3;

    RAY.set(ORIGIN, FWD);
    RAY.far = range;

    const targets: THREE.Object3D[] = [];
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh && o.userData.obstacle) {
        targets.push(o);
      }
    });
    const hits = RAY.intersectObjects(targets, false);
    const distance = hits.length > 0 ? hits[0].distance : Infinity;

    useRoverStore.getState().setUltrasonic(distance);

    // Cone visualization — length tracks measured distance (capped at range)
    const visLen = Math.min(distance, range);
    if (coneRef.current && settings.showUltrasonicCone) {
      coneRef.current.position.copy(ORIGIN).add(
        FWD.clone().multiplyScalar(visLen / 2)
      );
      coneRef.current.lookAt(ORIGIN.clone().add(FWD));
      coneRef.current.scale.set(1, 1, visLen);
      coneRef.current.visible = true;
    } else if (coneRef.current) {
      coneRef.current.visible = false;
    }

    // Line straight to hit point
    if (lineRef.current) {
      const positions = (
        lineRef.current.geometry.attributes.position as THREE.BufferAttribute
      ).array as Float32Array;
      positions[0] = ORIGIN.x;
      positions[1] = ORIGIN.y;
      positions[2] = ORIGIN.z;
      const tip = ORIGIN.clone().add(FWD.clone().multiplyScalar(visLen));
      positions[3] = tip.x;
      positions[4] = tip.y;
      positions[5] = tip.z;
      lineRef.current.geometry.attributes.position.needsUpdate = true;
      lineRef.current.visible = settings.showUltrasonicCone;
    }
  });

  return (
    <group>
      {/* Cone showing sensor field-of-view (raw geometry built point-up
          but rotated so the apex sits at the rover front) */}
      <mesh ref={coneRef} renderOrder={1}>
        <coneGeometry args={[0.35, 1, 16, 1, true]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Distance ray */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(6), 3]}
            count={2}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#22d3ee" />
      </lineSegments>
    </group>
  );
}
