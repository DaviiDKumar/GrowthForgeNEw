import { useEffect, useState } from "react";
import { useReducedMotionPref } from "./useReducedMotionPref";

function checkWebGLSupport() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function evaluateTier(reducedMotion) {
  if (reducedMotion || typeof window === "undefined") {
    return { tier: "static", isSmall: false, webglSupported: false };
  }

  const webglSupported = checkWebGLSupport();
  if (!webglSupported) {
    return { tier: "static", isSmall: window.innerWidth < 768, webglSupported: false };
  }

  const isSmall = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const saveData = Boolean(navigator.connection?.saveData);

  if (saveData || cores <= 2 || memory <= 2) {
    return { tier: "low", isSmall, webglSupported: true };
  }

  if (isSmall || cores <= 4) {
    return { tier: "medium", isSmall, webglSupported: true };
  }

  return { tier: "high", isSmall: false, webglSupported: true };
}

/**
 * Adaptive 3D quality selector:
 * - "high": Desktop full instanced sculpture + ambient particles + pointer rig
 * - "medium": Tablet/mobile simplified instancing + clamped DPR
 * - "low": Minimal geometry, no particles
 * - "static": Reduced-motion or WebGL-unavailable architectural fallback
 */
export function useDeviceTier() {
  const reducedMotion = useReducedMotionPref();
  const [state, setState] = useState(() => evaluateTier(reducedMotion));

  useEffect(() => {
    const update = () => setState(evaluateTier(reducedMotion));
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [reducedMotion]);

  return state;
}
