"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAppStore } from "@/lib/store";
import { sceneTimer } from "@/lib/sceneTimer";

const BOLT_POINTS: [number, number][] = [
  [0.18, 1.0],
  [-0.52, -0.12],
  [-0.06, -0.12],
  [-0.24, -1.0],
  [0.52, 0.16],
  [0.06, 0.16],
];

function createRadialTexture(stops: [number, string][]): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const Bolt: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const flashBoostRef = useRef(0);

  const boltPulseTrigger = useAppStore((s) => s.boltPulseTrigger);
  const triggerBoltPulse = useAppStore((s) => s.triggerBoltPulse);
  const openContactModal = useAppStore((s) => s.openContactModal);

  useEffect(() => {
    if (boltPulseTrigger > 0) {
      flashBoostRef.current = 1.35;
    }
  }, [boltPulseTrigger]);

  const boltGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const scale = 0.35;
    BOLT_POINTS.forEach(([x, y], i) => {
      if (i === 0) shape.moveTo(x * scale, y * scale);
      else shape.lineTo(x * scale, y * scale);
    });
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
    geo.center();
    return geo;
  }, []);

  const { shieldTex, glowTex } = useMemo(() => {
    return {
      shieldTex: createRadialTexture([
        [0, "rgba(4, 6, 12, 0.96)"],
        [0.55, "rgba(4, 6, 12, 0.82)"],
        [1, "rgba(4, 6, 12, 0)"],
      ]),
      glowTex: createRadialTexture([
        [0, "rgba(140, 200, 255, 0.88)"],
        [0.35, "rgba(47, 123, 255, 0.44)"],
        [0.7, "rgba(25, 70, 190, 0.12)"],
        [1, "rgba(0, 20, 90, 0)"],
      ]),
    };
  }, []);

  useEffect(() => {
    return () => {
      boltGeo.dispose();
      shieldTex.dispose();
      glowTex.dispose();
    };
  }, [boltGeo, shieldTex, glowTex]);

  useFrame((state) => {
    const t = sceneTimer.getElapsed();
    const delta = sceneTimer.getDelta();
    flashBoostRef.current = Math.max(0, flashBoostRef.current - delta * 1.8);
    const pulse =
      0.45 + 0.55 * Math.exp(-((t % 2.0) * 2.6)) + flashBoostRef.current;

    if (groupRef.current) {
      groupRef.current.quaternion.copy(state.camera.quaternion);
    }

    if (haloRef.current) {
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.min(1, 0.62 + 0.35 * pulse);
      haloRef.current.scale.setScalar(0.95 + 0.2 * pulse);
    }

    if (lightRef.current) {
      lightRef.current.intensity = 2.0 + 2.6 * pulse;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        position={[0, 0, -0.07]}
        onPointerOver={(e) => {
          const el = e.nativeEvent.target as HTMLElement | null;
          if (el?.closest("a, button, input, select, textarea, [role='dialog']")) return;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          const el = e.nativeEvent.target as HTMLElement | null;
          if (el?.closest("a, button, input, select, textarea, [role='dialog']")) return;
          e.stopPropagation();
          triggerBoltPulse();
          openContactModal();
        }}
      >
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={shieldTex} transparent depthWrite={false} />
      </mesh>

      <mesh ref={haloRef} position={[0, 0, -0.03]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshBasicMaterial
          map={glowTex}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh geometry={boltGeo}>
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#6BB5FF"
          emissiveIntensity={2.3}
          roughness={0.08}
          metalness={0.15}
        />
      </mesh>

      <pointLight ref={lightRef} color="#5AA9FF" intensity={2.6} distance={3.6} decay={2} />
    </group>
  );
};
