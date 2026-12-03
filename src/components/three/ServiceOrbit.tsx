"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { SERVICES } from "@/data/businessrepo";
import { useAppStore } from "@/lib/store";
import { sceneTimer } from "@/lib/sceneTimer";

/**
 * Draws the 7 bespoke domain vector icons onto crisp 256x256 dark-glass & glowing-blue
 * circular medallion textures matching /public/brand/poster.png.
 */
function createMedallionTexture(domainIndex: number, active: boolean): THREE.CanvasTexture {
  const size = 256;
  const c = size / 2;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    // Outer soft glow ring
    const outerGlow = ctx.createRadialGradient(c, c, 74, c, c, 126);
    outerGlow.addColorStop(0, active ? "rgba(90, 169, 255, 0.55)" : "rgba(47, 123, 255, 0.22)");
    outerGlow.addColorStop(1, "rgba(47, 123, 255, 0)");
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(c, c, 126, 0, Math.PI * 2);
    ctx.fill();

    // Dark obsidian medallion disc
    const discGrad = ctx.createRadialGradient(c - 22, c - 26, 8, c, c, 86);
    discGrad.addColorStop(0, active ? "#132342" : "#0B1324");
    discGrad.addColorStop(1, "#04070E");
    ctx.fillStyle = discGrad;
    ctx.beginPath();
    ctx.arc(c, c, 84, 0, Math.PI * 2);
    ctx.fill();

    // Crisp chrome / electric-blue bezel stroke
    ctx.lineWidth = active ? 4.5 : 3;
    ctx.strokeStyle = active ? "#FFFFFF" : "rgba(110, 175, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(c, c, 84, 0, Math.PI * 2);
    ctx.stroke();

    // Vector domain icon in center
    ctx.save();
    ctx.translate(c, c);
    ctx.strokeStyle = active ? "#FFFFFF" : "#8CBEFF";
    ctx.fillStyle = active ? "#FFFFFF" : "#8CBEFF";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (active) {
      ctx.shadowColor = "#5AA9FF";
      ctx.shadowBlur = 16;
    }

    switch (domainIndex) {
      case 0: {
        // Web Development: </> brackets
        ctx.beginPath();
        ctx.moveTo(-16, -16);
        ctx.lineTo(-32, 0);
        ctx.lineTo(-16, 16);
        ctx.moveTo(16, -16);
        ctx.lineTo(32, 0);
        ctx.lineTo(16, 16);
        ctx.moveTo(6, -22);
        ctx.lineTo(-6, 22);
        ctx.stroke();
        break;
      }
      case 1: {
        // IoT Projects: concentric wireless signal arcs + sensor dot
        for (const r of [16, 30]) {
          ctx.beginPath();
          ctx.arc(0, 14, r, -Math.PI * 0.78, -Math.PI * 0.22);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 18, 4.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 2: {
        // AI / ML Projects: 4-node neural graph
        const pts: [number, number][] = [
          [-20, -18],
          [20, -18],
          [-20, 18],
          [20, 18],
        ];
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(-20, -18);
        ctx.lineTo(20, 18);
        ctx.moveTo(20, -18);
        ctx.lineTo(-20, 18);
        ctx.moveTo(-20, -18);
        ctx.lineTo(20, -18);
        ctx.moveTo(-20, 18);
        ctx.lineTo(20, 18);
        ctx.stroke();
        for (const [px, py] of pts) {
          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }
      case 3: {
        // Mobile Apps: sleek smartphone frame
        ctx.beginPath();
        ctx.roundRect(-17, -28, 34, 56, 7);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-5, 19);
        ctx.lineTo(5, 19);
        ctx.stroke();
        break;
      }
      case 4: {
        // Data Science: analytics axes + rising trend line
        ctx.beginPath();
        ctx.moveTo(-24, -22);
        ctx.lineTo(-24, 22);
        ctx.lineTo(24, 22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-15, 10);
        ctx.lineTo(-3, -4);
        ctx.lineTo(8, 5);
        ctx.lineTo(20, -14);
        ctx.stroke();
        break;
      }
      case 5: {
        // Mechanical: CAD precision gear / sun reticle
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 19, Math.sin(a) * 19);
          ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
          ctx.stroke();
        }
        break;
      }
      default: {
        // ECE Projects: IC chip with pins
        ctx.beginPath();
        ctx.roundRect(-16, -16, 32, 32, 5);
        ctx.stroke();
        for (const off of [-8, 8]) {
          ctx.beginPath();
          ctx.moveTo(off, -16);
          ctx.lineTo(off, -26);
          ctx.moveTo(off, 16);
          ctx.lineTo(off, 26);
          ctx.moveTo(-16, off);
          ctx.lineTo(-26, off);
          ctx.moveTo(16, off);
          ctx.lineTo(26, off);
          ctx.stroke();
        }
        break;
      }
    }

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const INNER_ORBIT_R = 2.28;
const OUTER_ORBIT_R = 2.62;

const INNER_RING_PTS: [number, number, number][] = (() => {
  const seg = 128;
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    pts.push([Math.cos(a) * INNER_ORBIT_R, Math.sin(a) * INNER_ORBIT_R, -0.15]);
  }
  return pts;
})();

const OUTER_RING_PTS: [number, number, number][] = (() => {
  const seg = 128;
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    pts.push([Math.cos(a) * OUTER_ORBIT_R, Math.sin(a) * OUTER_ORBIT_R, -0.25]);
  }
  return pts;
})();

interface MedallionNodeProps {
  index: number;
  total: number;
}

const MedallionNode: React.FC<MedallionNodeProps> = ({ index, total }) => {
  const groupRef = useRef<THREE.Group>(null);
  const spriteRef = useRef<THREE.Sprite>(null);
  const [localHover, setLocalHover] = useState(false);

  const activeService = useAppStore((s) => s.activeService);
  const hoveredService = useAppStore((s) => s.hoveredService);
  const setHoveredService = useAppStore((s) => s.setHoveredService);
  const setActiveService = useAppStore((s) => s.setActiveService);
  const divisionMode = useAppStore((s) => s.divisionMode);
  const setDivisionMode = useAppStore((s) => s.setDivisionMode);
  const openContactModal = useAppStore((s) => s.openContactModal);
  const scrollProgress = useAppStore((s) => s.scrollProgress);

  const isSelected =
    localHover ||
    hoveredService === index ||
    (scrollProgress > 0.16 && scrollProgress < 0.78 && activeService === index);

  const { normalTex, activeTex } = useMemo(
    () => ({
      normalTex: createMedallionTexture(index, false),
      activeTex: createMedallionTexture(index, true),
    }),
    [index]
  );

  useEffect(() => {
    return () => {
      normalTex.dispose();
      activeTex.dispose();
    };
  }, [normalTex, activeTex]);

  // Start at top (Math.PI / 2) and step clockwise around the Geodesic Core like poster.png
  const baseAngle = Math.PI / 2 - (index / total) * Math.PI * 2;

  useFrame((state) => {
    if (!groupRef.current || !spriteRef.current) return;
    const t = sceneTimer.getElapsed();
    const angle = baseAngle + t * 0.09;
    const r = INNER_ORBIT_R;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const z = Math.sin(angle * 2 + index) * 0.28 + (isSelected ? 0.25 : 0);

    groupRef.current.position.set(x, y, z);
    groupRef.current.quaternion.copy(state.camera.quaternion);

    const targetScale = isSelected ? 0.68 : 0.5;
    const s = THREE.MathUtils.lerp(spriteRef.current.scale.x, targetScale, 0.14);
    spriteRef.current.scale.set(s, s, 1);
  });

  const isDomInteractiveTarget = (nativeTarget: EventTarget | null) => {
    const el = nativeTarget as HTMLElement | null;
    return !!el?.closest("a, button, input, select, textarea, [role='dialog']");
  };

  return (
    <group ref={groupRef}>
      {/* Generous billboarded circular hit mesh so clicking moving orbit icons is effortless */}
      <mesh
        onPointerOver={(e) => {
          if (isDomInteractiveTarget(e.nativeEvent.target)) return;
          e.stopPropagation();
          setLocalHover(true);
          setHoveredService(index);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setLocalHover(false);
          setHoveredService(null);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          if (isDomInteractiveTarget(e.nativeEvent.target)) return;
          e.stopPropagation();
          setActiveService(index);
          const domain = SERVICES[index];
          if (divisionMode === "business") {
            setDivisionMode("all");
          }
          requestAnimationFrame(() => {
            const el = document.getElementById("services");
            if (el) {
              el.scrollIntoView({ behavior: "smooth" });
            } else if (domain) {
              openContactModal(`${domain.name} Project`);
            }
          });
        }}
      >
        <circleGeometry args={[0.32, 24]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <sprite ref={spriteRef}>
        <spriteMaterial
          map={isSelected ? activeTex : normalTex}
          transparent
          opacity={isSelected ? 1 : 0.92}
          depthWrite={false}
        />
      </sprite>
    </group>
  );
};

export const ServiceOrbit: React.FC = () => {
  return (
    <group position={[0, -0.05, 0]}>
      {/* Concentric subtle orbital guide rings matching poster.png */}
      <Line
        points={INNER_RING_PTS}
        color="#3B82F6"
        lineWidth={0.85}
        dashed
        dashSize={0.12}
        gapSize={0.1}
        transparent
        opacity={0.26}
      />
      <Line
        points={OUTER_RING_PTS}
        color="#2F7BFF"
        lineWidth={0.65}
        transparent
        opacity={0.13}
      />

      {/* 7 Glowing Domain Icon Medallions */}
      {SERVICES.map((s, idx) => (
        <MedallionNode key={s.id} index={idx} total={SERVICES.length} />
      ))}
    </group>
  );
};
