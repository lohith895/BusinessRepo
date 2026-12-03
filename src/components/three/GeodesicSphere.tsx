"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { defaultGeodesic } from "@/lib/geodesic";
import { sceneTimer } from "@/lib/sceneTimer";

const SPHERE_RADIUS = 1.05;
const REVEAL_DURATION = 1.65;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const GeodesicSphere: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const strutsRef = useRef<THREE.InstancedMesh>(null);
  const xrayGeoRef = useRef<THREE.BufferGeometry>(null);
  const startTimeRef = useRef<number | null>(null);

  // Track cumulative mouse spin + target pitch for responsive mouse rotation
  const mouseSpinRef = useRef({
    lastX: null as number | null,
    lastY: null as number | null,
    targetYaw: 0,
    currentYaw: 0,
    targetPitch: 0,
    currentPitch: 0,
  });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      const st = mouseSpinRef.current;

      if (st.lastX !== null && st.lastY !== null) {
        const dx = nx - st.lastX;
        st.targetYaw += dx * 1.85;
      }
      st.lastX = nx;
      st.lastY = ny;
      st.targetPitch = -ny * 0.65;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Precompute sorted vertices & edges (south pole -> north pole) for doofen-style power-on reveal
  const { nodeTransforms, edgeTransforms, xrayPositions, totalLineVertices } = useMemo(() => {
    const verts = defaultGeodesic.verts.map(
      (v) => new THREE.Vector3(v[0] * SPHERE_RADIUS, v[1] * SPHERE_RADIUS, v[2] * SPHERE_RADIUS)
    );

    const nodeTransforms = verts.map((pos) => {
      // Normalized height 0..1 from bottom to top
      const normY = (pos.y / SPHERE_RADIUS + 1) * 0.5;
      return { pos, delay: normY * 0.85 };
    });

    const up = new THREE.Vector3(0, 1, 0);
    const sortedEdges = [...defaultGeodesic.edges].sort((e1, e2) => {
      const y1 = (verts[e1[0]].y + verts[e1[1]].y) * 0.5;
      const y2 = (verts[e2[0]].y + verts[e2[1]].y) * 0.5;
      return y1 - y2;
    });

    const edgeTransforms = sortedEdges.map(([a, b]) => {
      const vA = verts[a];
      const vB = verts[b];
      const mid = new THREE.Vector3().addVectors(vA, vB).multiplyScalar(0.5);
      const dir = new THREE.Vector3().subVectors(vB, vA);
      const length = dir.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
      const normY = (mid.y / SPHERE_RADIUS + 1) * 0.5;
      return { mid, quat, length, delay: normY * 0.85 };
    });

    const lineCoords = new Float32Array(sortedEdges.length * 6);
    sortedEdges.forEach(([a, b], idx) => {
      const vA = verts[a];
      const vB = verts[b];
      lineCoords[idx * 6 + 0] = vA.x;
      lineCoords[idx * 6 + 1] = vA.y;
      lineCoords[idx * 6 + 2] = vA.z;
      lineCoords[idx * 6 + 3] = vB.x;
      lineCoords[idx * 6 + 4] = vB.y;
      lineCoords[idx * 6 + 5] = vB.z;
    });

    return {
      nodeTransforms,
      edgeTransforms,
      xrayPositions: lineCoords,
      totalLineVertices: sortedEdges.length * 2,
    };
  }, []);

  useFrame(() => {
    const t = sceneTimer.getElapsed();
    if (startTimeRef.current === null) startTimeRef.current = t;
    const elapsed = t - startTimeRef.current;

    if (groupRef.current) {
      const st = mouseSpinRef.current;
      st.currentYaw = THREE.MathUtils.lerp(st.currentYaw, st.targetYaw, 0.085);
      st.currentPitch = THREE.MathUtils.lerp(
        st.currentPitch,
        st.targetPitch,
        0.085
      );

      // Idle spin + smooth mouse-driven rotation
      groupRef.current.rotation.y = t * 0.22 + st.currentYaw;
      groupRef.current.rotation.x =
        0.18 + Math.sin(t * 0.35) * 0.03 + st.currentPitch;
    }

    // Animate X-ray wireframe draw range during power-on
    if (xrayGeoRef.current) {
      const p = THREE.MathUtils.clamp(elapsed / REVEAL_DURATION, 0, 1);
      const count = p >= 1 ? Infinity : Math.floor((totalLineVertices * easeOutCubic(p)) / 2) * 2;
      xrayGeoRef.current.setDrawRange(0, count);
    }

    // Update instanced chrome nodes (scale in during power-on, then hold)
    if (nodesRef.current && elapsed < REVEAL_DURATION + 0.5) {
      nodeTransforms.forEach((n, i) => {
        const local = THREE.MathUtils.clamp((elapsed - n.delay) / 0.65, 0, 1);
        const s = easeOutCubic(local);
        dummy.position.copy(n.pos);
        dummy.quaternion.identity();
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        nodesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Update instanced chrome cylinder struts
    if (strutsRef.current && elapsed < REVEAL_DURATION + 0.5) {
      edgeTransforms.forEach((e, i) => {
        const local = THREE.MathUtils.clamp((elapsed - e.delay) / 0.65, 0, 1);
        const s = easeOutCubic(local);
        dummy.position.copy(e.mid);
        dummy.quaternion.copy(e.quat);
        dummy.scale.set(s, e.length * s, s);
        dummy.updateMatrix();
        strutsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      strutsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Subtle electric-blue X-ray overlay matching doofen's glowing topology */}
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={xrayGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[xrayPositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#5AA9FF"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Instanced Metallic Chrome Cylinder Struts */}
      <instancedMesh
        ref={strutsRef}
        args={[undefined, undefined, edgeTransforms.length]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.011, 0.011, 1, 8]} />
        <meshStandardMaterial
          color="#DCE3EC"
          metalness={0.92}
          roughness={0.18}
          emissive="#162848"
          emissiveIntensity={0.25}
        />
      </instancedMesh>

      {/* Instanced Metallic Chrome Ball Nodes at every Geodesic Vertex */}
      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, nodeTransforms.length]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.036, 16, 16]} />
        <meshStandardMaterial
          color="#F5F8FC"
          metalness={0.96}
          roughness={0.12}
          emissive="#24467A"
          emissiveIntensity={0.22}
        />
      </instancedMesh>
    </group>
  );
};
