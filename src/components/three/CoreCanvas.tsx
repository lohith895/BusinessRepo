"use client";

import React, { useEffect, useRef, useState } from "react";
import { sceneTimer } from "@/lib/sceneTimer";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GeodesicCoreModel } from "./GeodesicCoreModel";
import { OrbitalSystem } from "./OrbitalSystem";
import { ServiceOrbit } from "./ServiceOrbit";
import { useAppStore } from "@/lib/store";

const lerp = THREE.MathUtils.lerp;
const smoothstep = (t: number) => t * t * (3 - 2 * t);

function disposeSceneResources(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const materials = Array.isArray(mesh.material)
      ? mesh.material
      : mesh.material
      ? [mesh.material]
      : [];
    for (const mat of materials) {
      const stdMat = mat as THREE.MeshStandardMaterial;
      stdMat.map?.dispose();
      stdMat.emissiveMap?.dispose();
      stdMat.roughnessMap?.dispose();
      stdMat.metalnessMap?.dispose();
      stdMat.normalMap?.dispose();
      stdMat.alphaMap?.dispose();
      mat.dispose();
    }
  });
}

const SceneTimerTicker: React.FC = () => {
  useEffect(() => {
    sceneTimer.connect(document);
    sceneTimer.reset();
    return () => {
      sceneTimer.disconnect();
    };
  }, []);

  useFrame(() => {
    sceneTimer.update();
  }, -10);

  return null;
};

const CameraRig: React.FC = () => {
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const lookAtTarget = useRef(new THREE.Vector3(-1.52, 0.04, 0));
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    const p = scrollProgress;
    const cam = state.camera;
    const isDesktop = state.size.width >= 1024;

    let camX = 0;
    let camY = 0.08;
    let camZ = isDesktop ? 6.28 : 8.4;
    let lookX = isDesktop ? -1.52 : 0;
    let lookY = isDesktop ? 0.04 : -0.95;

    if (isDesktop) {
      if (p < 0.34) {
        const t = smoothstep(p / 0.34);
        camX = lerp(0.18, -0.35, t);
        camY = lerp(0.08, 0.42, t);
        camZ = lerp(6.28, 7.1, t);
        lookX = lerp(-1.52, -0.65, t);
        lookY = lerp(0.04, -0.08, t);
      } else if (p < 0.72) {
        const t = smoothstep((p - 0.34) / 0.38);
        camX = lerp(-0.35, 0.95, t);
        camY = lerp(0.42, 0.55, t);
        camZ = lerp(6.9, 6.5, t);
        lookX = lerp(-0.65, 0.55, t);
        lookY = lerp(-0.08, 0.05, t);
      } else {
        const t = smoothstep((p - 0.72) / 0.28);
        camX = lerp(0.95, 0, t);
        camY = lerp(0.55, 0.12, t);
        camZ = lerp(6.5, 5.85, t);
        lookX = lerp(0.55, 0, t);
        lookY = lerp(0.05, 0, t);
      }
    } else {
      camX = lerp(0, 0.25, p);
      camY = lerp(0.15, -0.2, p);
      camZ = lerp(8.4, 9.2, p);
      lookX = 0;
      lookY = lerp(-0.95, -0.1, smoothstep(Math.min(1, p * 2.2)));
    }

    const px = isDesktop ? pointerRef.current.x * 0.26 : 0;
    const py = isDesktop ? pointerRef.current.y * 0.18 : 0;
    const alpha = sceneTimer.getElapsed() < 0.15 ? 1 : 0.075;

    cam.position.x = lerp(cam.position.x, camX + px, alpha);
    cam.position.y = lerp(cam.position.y, camY + py, alpha);
    cam.position.z = lerp(cam.position.z, camZ, alpha);

    lookAtTarget.current.x = lerp(lookAtTarget.current.x, lookX, alpha);
    lookAtTarget.current.y = lerp(lookAtTarget.current.y, lookY, alpha);
    lookAtTarget.current.z = 0;

    cam.lookAt(lookAtTarget.current);
  });

  return null;
};

export const StudioLights: React.FC = () => (
  <>
    <ambientLight intensity={0.68} />
    <hemisphereLight args={["#FFFFFF", "#0B1933", 1.15]} />
    <directionalLight position={[4, 6, 5]} intensity={2.6} color="#FFFFFF" />
    <directionalLight position={[-5, 3, -3]} intensity={1.75} color="#8CBEFF" />
    <directionalLight position={[0, 1.5, 6]} intensity={1.35} color="#EAF2FF" />
    <directionalLight position={[0, -5, 2]} intensity={1.1} color="#2F7BFF" />
  </>
);

interface CoreCanvasProps {
  onContextLost?: () => void;
}

export const CoreCanvas: React.FC<CoreCanvasProps> = ({ onContextLost }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const glContextRef = useRef<{ gl: THREE.WebGLRenderer; scene: THREE.Scene } | null>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [maxDpr, setMaxDpr] = useState(1.5);
  const [eventTarget, setEventTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const updateViewportMetrics = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      const rawDpr = window.devicePixelRatio || 1;
      setMaxDpr(Math.min(rawDpr, mobile ? 1.5 : 2));
    };

    const raf = requestAnimationFrame(() => {
      updateViewportMetrics();
      // Only attach global pointer raycasting on desktop where hover/orbit inspection is primary
      if (window.innerWidth >= 768) {
        setEventTarget(document.body);
      } else {
        setEventTarget(null);
      }
    });

    const onVis = () => setTabVisible(!document.hidden);

    let io: IntersectionObserver | null = null;
    if (wrapperRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setInView(entry.isIntersecting);
          }
        },
        { threshold: 0.01 }
      );
      io.observe(wrapperRef.current);
    }

    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", updateViewportMetrics, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", updateViewportMetrics);

      if (glContextRef.current) {
        const { gl, scene } = glContextRef.current;
        disposeSceneResources(scene);
        gl.renderLists.dispose();
        gl.dispose();
        glContextRef.current = null;
      }
    };
  }, []);

  const frameloop = inView && tabVisible ? "always" : "never";

  return (
    <div ref={wrapperRef} className="w-full h-full max-w-full overflow-hidden pointer-events-none">
      <Canvas
        camera={{ position: [0.18, 0.08, 6.28], fov: 44 }}
        style={{
          width: "100%",
          height: "100%",
          maxWidth: "100%",
          background: "transparent",
          pointerEvents: "none",
          touchAction: "pan-y",
        }}
        eventSource={eventTarget ?? undefined}
        eventPrefix="client"
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        onCreated={({ gl, scene }) => {
          glContextRef.current = { gl, scene };
          const handleContextLost = (event: Event) => {
            event.preventDefault();
            onContextLost?.();
          };
          gl.domElement.addEventListener("webglcontextlost", handleContextLost, {
            once: true,
          });
        }}
        frameloop={frameloop}
        dpr={[1, maxDpr]}
      >
        <SceneTimerTicker />
        <StudioLights />
        <CameraRig />
        <OrbitalSystem />
        <GeodesicCoreModel showWordmark />
        <ServiceOrbit />
      </Canvas>
    </div>
  );
};
