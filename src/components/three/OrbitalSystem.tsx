"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { sceneTimer } from "@/lib/sceneTimer";

function createSoftStarTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.3, "rgba(165, 210, 255, 0.85)");
    grad.addColorStop(0.7, "rgba(47, 123, 255, 0.2)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildStarShell(count: number, minR: number, maxR: number, seedInit: number) {
  const positions = new Float32Array(count * 3);
  let seed = seedInit;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const r = minR + rand() * (maxR - minR);
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return g;
}

function buildCircleRing(radius: number): [number, number, number][] {
  const seg = 160;
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
  }
  return pts;
}

const CELESTIAL_RING_A = buildCircleRing(4.4);
const CELESTIAL_RING_B = buildCircleRing(6.1);

export const OrbitalSystem: React.FC = () => {
  const nearRef = useRef<THREE.Points>(null);
  const farRef = useRef<THREE.Points>(null);
  const ringsRef = useRef<THREE.Group>(null);

  const starTex = useMemo(() => createSoftStarTexture(), []);
  const nearGeo = useMemo(() => buildStarShell(520, 4.2, 9.5, 421337), []);
  const farGeo = useMemo(() => buildStarShell(680, 8.5, 16.0, 991823), []);

  useEffect(() => {
    return () => {
      starTex?.dispose();
      nearGeo.dispose();
      farGeo.dispose();
    };
  }, [starTex, nearGeo, farGeo]);

  useFrame(() => {
    const t = sceneTimer.getElapsed();
    if (nearRef.current) {
      nearRef.current.rotation.y = t * 0.022;
      nearRef.current.rotation.x = Math.sin(t * 0.05) * 0.08;
    }
    if (farRef.current) {
      farRef.current.rotation.y = -t * 0.01;
      farRef.current.rotation.z = Math.cos(t * 0.03) * 0.05;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.035;
    }
  });

  return (
    <group>
      {/* Near Optical Bokeh Chrome & Ice-Blue Stars */}
      <points ref={nearRef} geometry={nearGeo}>
        <pointsMaterial
          map={starTex ?? undefined}
          color="#B8D8FF"
          size={0.13}
          sizeAttenuation
          transparent
          opacity={0.78}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Deep-Space Ambient Star Dust */}
      <points ref={farRef} geometry={farGeo}>
        <pointsMaterial
          map={starTex ?? undefined}
          color="#5AA9FF"
          size={0.1}
          sizeAttenuation
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Gossamer Deep-Space Celestial Equatorial Rings */}
      <group ref={ringsRef} position={[0, -0.35, -1.2]}>
        <group rotation={[0.42, 0.2, -0.18]}>
          <Line
            points={CELESTIAL_RING_A}
            color="#3B82F6"
            lineWidth={0.75}
            dashed
            dashSize={0.22}
            gapSize={0.16}
            transparent
            opacity={0.2}
          />
        </group>
        <group rotation={[-0.32, -0.15, 0.24]}>
          <Line
            points={CELESTIAL_RING_B}
            color="#8CBEFF"
            lineWidth={0.6}
            transparent
            opacity={0.12}
          />
        </group>
      </group>
    </group>
  );
};
