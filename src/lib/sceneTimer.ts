import * as THREE from "three";

/**
 * Configures Three.js's official console router so @react-three/fiber 9.8.x's
 * internal `new THREE.Clock()` store field doesn't spam deprecation warnings,
 * while keeping all genuine Three.js logs, warnings, and errors intact.
 *
 * All BusinessRepo 3D animations use `sceneTimer` (`THREE.Timer`) directly.
 */
THREE.setConsoleFunction((type, message, ...params) => {
  if (
    type === "warn" &&
    typeof message === "string" &&
    message.includes("THREE.Clock: This module has been deprecated")
  ) {
    return;
  }
  console[type](message, ...params);
});

/**
 * Shared `THREE.Timer` instance (replaces deprecated `THREE.Clock`).
 * Updated once per simulation frame via `<SceneTimerTicker />` in `CoreCanvas`
 * and connected to `document` for Page Visibility delta clamping.
 */
export const sceneTimer = new THREE.Timer();
