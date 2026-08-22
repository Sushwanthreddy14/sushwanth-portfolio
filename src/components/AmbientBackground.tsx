"use client";

import { motion, useReducedMotion } from "framer-motion";

// Slow, looping gradient blobs — gives the hero a cinematic, "video-like"
// ambient motion without shipping an actual video file.
export function AmbientBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-32 top-[-10%] h-[480px] w-[480px] rounded-full opacity-25 blur-[110px]"
        style={{ background: "var(--accent-2)" }}
        animate={reduceMotion ? undefined : { x: [0, 60, -20, 0], y: [0, 40, 80, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10%] top-[10%] h-[420px] w-[420px] rounded-full opacity-20 blur-[110px]"
        style={{ background: "var(--accent)" }}
        animate={reduceMotion ? undefined : { x: [0, -50, 30, 0], y: [0, 60, -30, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[30%] h-[380px] w-[380px] rounded-full opacity-15 blur-[110px]"
        style={{ background: "var(--accent-2)" }}
        animate={reduceMotion ? undefined : { x: [0, 40, -40, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
