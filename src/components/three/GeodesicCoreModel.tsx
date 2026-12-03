"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GeodesicSphere } from "./GeodesicSphere";
import { OrbitRings } from "./OrbitRings";
import { Bolt } from "./Bolt";
import { ChromeWordmark } from "./ChromeWordmark";

interface GeodesicCoreModelProps {
  showWordmark?: boolean;
}

/**
 * The signature BusinessRepo 3D Logo Monument with interactive mouse-driven 3D rotation:
 * - Whole monument tilts smoothly in 3D toward cursor (keeping wordmark legible while showing 3D extrusion)
 * - Inner GeodesicSphere spins freely with mouse movement & momentum
 * - Dual OrbitRings gimbal with subtle gyroscopic response
 */
export const GeodesicCoreModel: React.FC<GeodesicCoreModelProps> = ({
  showWordmark = true,
}) => {
  const coreGroupRef = useRef<THREE.Group>(null);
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
    if (!coreGroupRef.current) return;
    const targetRotY = pointerRef.current.x * 0.38;
    const targetRotX = -pointerRef.current.y * 0.24;

    coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      coreGroupRef.current.rotation.y,
      targetRotY,
      0.08
    );
    coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      coreGroupRef.current.rotation.x,
      targetRotX,
      0.08
    );
  });

  return (
    <group ref={coreGroupRef} position={[0, -0.16, 0]}>
      <GeodesicSphere />
      <OrbitRings />
      <Bolt />
      {showWordmark && (
        <Suspense fallback={null}>
          <ChromeWordmark />
        </Suspense>
      )}
    </group>
  );
};
