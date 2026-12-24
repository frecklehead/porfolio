"use client";
import { motion, useSpring } from "framer-motion";

const spring = { stiffness: 220, damping: 16, mass: 0.4 };

/** Leans its child toward the pointer. */
export default function Magnetic({ children, strength = 0.28, className = "" }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
