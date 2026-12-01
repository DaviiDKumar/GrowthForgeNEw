import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  MOTION_DURATION,
  MOTION_EASE,
  VIEWPORT_CONFIG,
} from "./motionTokens";

/**
 * Global Framer Motion configuration honoring user reduced-motion preferences.
 */
export function StudioMotionProvider({ children, reducedMotion = "user" }) {
  return <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>;
}

/**
 * Controlled scroll-triggered reveal. Never delays above-the-fold content when
 * `immediate` is true, and collapses transform motion under reduced-motion.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  immediate = false,
  as = "div",
}) {
  const reduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (reduced) {
    return <Component className={className}>{children}</Component>;
  }

  if (immediate) {
    return (
      <Component
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: MOTION_DURATION.base,
          delay,
          ease: MOTION_EASE,
        }}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: MOTION_DURATION.base,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Masked line reveal for editorial headlines without blocking readability.
 */
export function TextMaskReveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: MOTION_DURATION.slow,
          delay,
          ease: MOTION_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function StaggerGroup({ children, className = "", stagger = 0.06 }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
