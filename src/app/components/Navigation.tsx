import { NavLink, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { motion, useScroll, useAnimate } from "motion/react";

const FF = "'Martian Mono', monospace";

function LogoAsterisk({ spin }: { spin: number }) {
  const [scope, animate] = useAnimate();
  const rotation = spin * 360;

  useEffect(() => {
    if (spin === 0) return;
    animate(scope.current, { rotate: rotation }, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
  }, [spin]);

  return (
    <motion.svg
      ref={scope}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", flexShrink: 0 }}
    >
      {[0, 60, 120].map((angle) => (
        <rect
          key={angle}
          x="8.25"
          y="1"
          width="3.5"
          height="18"
          rx="0.6"
          fill="#FF2D00"
          transform={`rotate(${angle} 10 10)`}
        />
      ))}
    </motion.svg>
  );
}

export function Navigation() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [spinCount, setSpinCount] = useState(0);

  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (y) => {
      setScrolled(y > 60);
    });
    return unsub;
  }, [scrollY]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const links = [
    { to: "/projects", label: "Projects" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <motion.nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "64px",
          display: "flex",
          alignItems: "center",
          backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,1)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.06)" : "none",
          transition: "background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease",
        }}
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          style={{
            width: "100%",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <NavLink
            to="/"
            style={{ textDecoration: "none" }}
            onMouseEnter={() => setSpinCount((c) => c + 1)}
          >
            <span
              style={{
                fontFamily: FF,
                fontSize: "15px",
                fontWeight: 700,
                color: "#111111",
                letterSpacing: "0.02em",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <LogoAsterisk spin={spinCount} />
              SUBSTRACT
            </span>
          </NavLink>

          {/* Desktop Links */}
          <div
            className="desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                style={({ isActive }) => ({
                  fontFamily: FF,
                  fontSize: "11px",
                  fontWeight: 300,
                  color: isActive ? "#FFFFFF" : "#111111",
                  textDecoration: "none",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  backgroundColor: isActive ? "#111111" : "transparent",
                  padding: "6px 16px",
                  borderRadius: "100px",
                  transition: "background-color 0.2s ease, color 0.2s ease",
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              flexDirection: "column",
              gap: "5px",
            }}
            aria-label="Toggle menu"
          >
            <span style={{ display: "block", width: "20px", height: "1px", backgroundColor: "#111111", transition: "transform 0.2s ease, opacity 0.2s ease", transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none" }} />
            <span style={{ display: "block", width: "20px", height: "1px", backgroundColor: "#111111", opacity: menuOpen ? 0 : 1, transition: "opacity 0.2s ease" }} />
            <span style={{ display: "block", width: "20px", height: "1px", backgroundColor: "#111111", transition: "transform 0.2s ease, opacity 0.2s ease", transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          style={{
            position: "fixed",
            top: "64px",
            left: 0,
            right: 0,
            backgroundColor: "#FFFFFF",
            zIndex: 99,
            padding: "24px 40px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          }}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                fontFamily: FF,
                fontSize: "13px",
                fontWeight: 700,
                color: "#111111",
                letterSpacing: "0.02em",
                display: "block",
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </motion.div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}