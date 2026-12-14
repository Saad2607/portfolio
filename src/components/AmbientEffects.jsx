import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function AmbientEffects() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePos, setMousePos] = useState({ x: -500, y: -500, active: false });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY, active: true });
        rafId = null;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Laser Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-gradient-to-r from-[#853BFF] via-[#4C68FF] to-[#258BFF] shadow-[0_0_12px_rgba(133,59,255,0.8)] pointer-events-none"
      />

      {/* Ambient Desktop Cursor Aurora */}
      {mousePos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(133, 59, 255, 0.09), rgba(37, 139, 255, 0.04) 40%, transparent 72%)`
          }}
        />
      )}
    </>
  );
}
