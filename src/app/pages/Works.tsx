import { Link } from "react-router";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { projects } from "../data/projects";

const FF = "'Martian Mono', monospace";
const FB = "'IBM Plex Mono', monospace";

const SCROLL_KEY = "works-scroll-y";

export function Works() {
  useEffect(() => {
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved !== null) {
      window.scrollTo({ top: parseInt(saved, 10), behavior: "instant" });
      sessionStorage.removeItem(SCROLL_KEY);
    }
  }, []);

  const saveScroll = () => {
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
  };

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "96px 40px 96px",
      }}
    >
      <div
        className="works-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onNavigate={saveScroll} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .works-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .works-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function ProjectCard({ project, onNavigate }: { project: typeof projects[0]; onNavigate: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/projects/${project.id}`}
      style={{ textDecoration: "none", display: "block" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onNavigate}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "16px",
          aspectRatio: "1/1",
          backgroundColor: "#F0F0F0",
        }}
      >
        {/* Image */}
        <motion.img
          src={project.img}
          alt={project.title}
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* Hover overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Info pill — slides up on hover */}
        <motion.div
          initial={false}
          animate={{ y: hovered ? 0 : 10, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            right: "20px",
            pointerEvents: "none",
          }}
        >
          {/* Top row: category + year */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "6px",
            }}
          >
            <span
              style={{
                fontFamily: FF,
                fontSize: "10px",
                fontWeight: 300,
                color: "rgba(255,255,255,0.6)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {project.category}
            </span>
            <span
              style={{
                fontFamily: FF,
                fontSize: "10px",
                fontWeight: 300,
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "0.08em",
              }}
            >
              {project.year}
            </span>
          </div>

          {/* Title */}
          <p
            style={{
              fontFamily: FF,
              fontSize: "13px",
              fontWeight: 700,
              color: "#FFFFFF",
              margin: "0 0 6px 0",
              letterSpacing: "0.02em",
              lineHeight: 1.2,
            }}
          >
            {project.title}
          </p>

          {/* Description */}
          <p
            style={{
              fontFamily: FB,
              fontSize: "11px",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            {project.description}
          </p>
        </motion.div>
      </div>
    </Link>
  );
}