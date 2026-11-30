import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useReducedMotionPref } from "./useReducedMotionPref";

/**
 * Accessible smooth-scroll foundation built on Lenis.
 * - Automatically disables when prefers-reduced-motion is enabled.
 * - Pauses automatically when a modal/drawer sets data-scroll-locked="true" on <html>.
 * - Resets cleanly on React Router pathname changes so ScrollToTop never fights inertia.
 * - Supports native anchor scrolling and cleans up RAF + Lenis instance on unmount.
 */
export function useSmoothScroll({ pathname, enabled = true } = {}) {
  const reducedMotion = useReducedMotionPref();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || reducedMotion || typeof window === "undefined") {
      lenisRef.current = null;
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    const syncLockState = () => {
      if (document.documentElement.dataset.scrollLocked === "true") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncLockState();

    const observer = new MutationObserver(syncLockState);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, reducedMotion]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return lenisRef;
}
