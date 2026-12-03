"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Text3D } from "@react-three/drei";
import * as THREE from "three";
import { sceneTimer } from "@/lib/sceneTimer";

const WORD = "BUSINESSREPO";
const ARC_RADIUS = 1.62;
const TOTAL_SPAN = 2.08;

const GLYPH_WEIGHTS: Record<string, number> = {
  B: 1.02,
  U: 1.04,
  S: 0.98,
  I: 0.56,
  N: 1.08,
  E: 0.96,
  R: 1.04,
  P: 0.98,
  O: 1.08,
};

const PLACEMENTS = (() => {
  const chars = WORD.split("");
  const weights = chars.map((c) => GLYPH_WEIGHTS[c] ?? 1);
  const sum = weights.reduce((a, b) => a + b, 0);

  let cursor = Math.PI / 2 + TOTAL_SPAN / 2;
  return chars.map((char, idx) => {
    const span = (weights[idx] / sum) * TOTAL_SPAN;
    const theta = cursor - span / 2;
    cursor -= span;
    return {
      char,
      idx,
      x: ARC_RADIUS * Math.cos(theta),
      y: ARC_RADIUS * Math.sin(theta) - 0.14,
      rotZ: theta - Math.PI / 2,
    };
  });
})();

export const ChromeWordmark: React.FC = () => {
  const sweepLightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    const t = sceneTimer.getElapsed();
    if (sweepLightRef.current) {
      const cycle = ((t % 5) / 5) * 2 - 1;
      const angle = Math.PI / 2 - cycle * (TOTAL_SPAN * 0.65);
      sweepLightRef.current.position.set(
        (ARC_RADIUS + 0.25) * Math.cos(angle),
        (ARC_RADIUS + 0.25) * Math.sin(angle) - 0.1,
        0.55
      );
    }
  });

  return (
    <group>
      <pointLight
        ref={sweepLightRef}
        color="#CFE4FF"
        intensity={0.95}
        distance={2.0}
        decay={2}
      />

      {PLACEMENTS.map(({ char, idx, x, y, rotZ }) => (
        <group key={`${char}-${idx}`} position={[x, y, 0]} rotation={[0, 0, rotZ]}>
          <Center>
            <Text3D
              font="/fonts/unbounded-black.typeface.json"
              size={0.215}
              height={0.065}
              curveSegments={5}
              bevelEnabled
              bevelThickness={0.012}
              bevelSize={0.008}
              bevelSegments={2}
            >
              {char}
              <meshStandardMaterial
                color="#F4F7FB"
                metalness={0.92}
                roughness={0.14}
                emissive="#1C3154"
                emissiveIntensity={0.24}
              />
            </Text3D>
          </Center>
        </group>
      ))}
    </group>
  );
};
