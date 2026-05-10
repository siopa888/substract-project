import { useEffect, useState } from "react";
import { motion, useMotionValue } from "motion/react";

function isDarkBackground(el: Element | null): boolean {
  let current = el;
  while (current && current !== document.body) {
    const bg = window.getComputedStyle(current).backgroundColor;
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") {
      current = current.parentElement;
      continue;
    }
    // Parse rgb/rgba
    const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) {
      const r = parseInt(m[1]);
      const g = parseInt(m[2]);
      const b = parseInt(m[3]);
      // Relative luminance
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance < 0.35;
    }
    current = current.parentElement;
  }
  return false;
}

export function CursorDot() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      // Check background under cursor
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setDark(isDarkBackground(el));
    };
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);
    const checkHover = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovered(!!t.closest("a, button, [role='button'], input, textarea, select, label"));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousemove", checkHover);
    document.addEventListener("mouseenter", enter);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousemove", checkHover);
      document.removeEventListener("mouseenter", enter);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y, visible]);

  const color = dark ? "#FFFFFF" : "#111111";

  return (
    <>
      {/* Asterisk — visible when not hovering a clickable */}
      <motion.div
        style={{
          position: "fixed",
          left: x,
          top: y,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 10000,
          lineHeight: 1,
          userSelect: "none",
        }}
        animate={{
          opacity: visible && !hovered ? 1 : 0,
          scale: hovered ? 0.4 : 1,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block" }}
        >
          {[0, 60, 120].map((angle) => (
            <rect
              key={angle}
              x="8.5"
              y="1"
              width="3.5"
              height="18"
              rx="0.6"
              fill={color}
              transform={`rotate(${angle} 10 10)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Circle — visible when hovering a clickable element */}
      <motion.div
        style={{
          position: "fixed",
          left: x,
          top: y,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 10000,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: `1.5px solid ${color}`,
          backgroundColor: "transparent",
        }}
        animate={{
          opacity: visible && hovered ? 1 : 0,
          scale: hovered ? 1 : 0.4,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />

      <style>{`
        @media (pointer: fine) {
          * { cursor: none !important; }
        }
      `}</style>
    </>
  );
}
