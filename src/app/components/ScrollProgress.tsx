import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        backgroundColor: "#111111",
        transformOrigin: "0%",
        scaleX: scrollYProgress,
        zIndex: 200,
      }}
    />
  );
}