import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltGlowCard({
  children,
  className = "",
  maxTilt = 6,
  glowColor = "rgba(133, 59, 255, 0.22)"
}) {
  const cardRef = useRef(null);
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 50, active: false });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 22
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 22
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    x.set(px - 0.5);
    y.set(py - 0.5);
    setSheenPos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setSheenPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: "preserve-3d"
      }}
      className={`relative ${className}`}
    >
      {children}

      {/* Holographic cursor light sheen overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{
          opacity: sheenPos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${sheenPos.x}% ${sheenPos.y}%, ${glowColor}, transparent 70%)`
        }}
      />
    </motion.div>
  );
}
