"use client";

import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneTimer } from "@/lib/sceneTimer";

const RING_A_RADIUS = 1.38;
const RING_B_RADIUS = 1.44;

export const OrbitRings: React.FC = () => {
  const outerGroupRef = useRef<THREE.Group>(null);
  const glintARef = useRef<THREE.Group>(null);
  const glintBRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame(() => {
    const t = sceneTimer.getElapsed();

    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.y,
        pointerRef.current.x * 0.32,
        0.075
      );
      outerGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.z,
        -pointerRef.current.y * 0.18,
        0.075
      );
    }

    // Travelling glint along Ring A
    if (glintARef.current) {
      const a = t * 1.05;
      glintARef.current.position.set(
        Math.cos(a) * RING_A_RADIUS,
        Math.sin(a) * RING_A_RADIUS,
        0
      );
    }

    // Counter-travelling glint along Ring B
    if (glintBRef.current) {
      const b = -t * 0.82 + 1.4;
      glintBRef.current.position.set(
        Math.cos(b) * RING_B_RADIUS,
        Math.sin(b) * RING_B_RADIUS,
        0
      );
    }
  });

  return (
    <group ref={outerGroupRef}>
      {/* Ring A: +0.26 rad tilt matching logo-3d.jpeg */}
      <group rotation={[Math.PI / 2 - 0.26, 0.18, 0.22]} position={[0, 0.06, 0]}>
        <mesh>
          <torusGeometry args={[RING_A_RADIUS, 0.015, 16, 128]} />
          <meshStandardMaterial
            color="#EDF2F7"
            metalness={0.95}
            roughness={0.14}
            emissive="#1D355E"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Travelling white/electric-blue glint on Ring A */}
        <group ref={glintARef}>
          <mesh>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial
              color="#5AA9FF"
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      {/* Ring B: -0.22 rad tilt matching logo-3d.jpeg */}
      <group rotation={[Math.PI / 2 + 0.22, -0.15, -0.2]} position={[0, -0.08, 0]}>
        <mesh>
          <torusGeometry args={[RING_B_RADIUS, 0.013, 16, 128]} />
          <meshStandardMaterial
            color="#DDE4EE"
            metalness={0.95}
            roughness={0.16}
            emissive="#1D355E"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Travelling glint on Ring B */}
        <group ref={glintBRef}>
          <mesh>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial
              color="#8CBEFF"
              transparent
              opacity={0.5}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};
