import { Link } from "react-router";
import { useState } from "react";
import { projects } from "../data/projects";
import { ScrollReveal } from "../components/ScrollReveal";

const FF = "'Martian Mono', monospace";
const FB = "'IBM Plex Mono', monospace";
const BLACK = "#111111";
const MUTED = "#999999";

/* Take the first 4 projects as "latest" */
const latestProjects = projects.slice(0, 4);

export function Home() {
  return (
    <div>
      {/* ── Hero: marquee centered in viewport ── */}
      <div
        style={{
          height: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ width: "100%", overflow: "hidden" }}>
          <div
            className="marquee-track"
            style={{
              display: "flex",
              gap: "20px",
              width: "max-content",
              animation: "marquee 50.8s linear infinite",
            }}
          >
            {[...projects, ...projects].map((project, i) => (
              <MarqueeCard
                key={i}
                img={{
                  src: project.img,
                  label: project.title,
                  category: project.category,
                  id: project.id,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Latest projects ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
        <section style={{ paddingTop: "96px", paddingBottom: "96px" }}>
          {/* Section header */}
          <ScrollReveal>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "48px",
              }}
            >
              <h2
                style={{
                  fontFamily: FF,
                  fontSize: "clamp(18px, 2.2vw, 28px)",
                  fontWeight: 700,
                  color: BLACK,
                  letterSpacing: "0.02em",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                Latest projects
              </h2>
              <Link
                to="/projects"
                style={{
                  fontFamily: FF,
                  fontSize: "11px",
                  fontWeight: 300,
                  color: MUTED,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = BLACK)}
                onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
              >
                View all →
              </Link>
            </div>
          </ScrollReveal>

          {/* 2×2 grid */}
          <div
            className="latest-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {latestProjects.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.08}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <ScrollReveal>
          <section
            style={{
              marginBottom: "96px",
              backgroundColor: BLACK,
              borderRadius: "24px",
              padding: "56px 48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "32px",
            }}
            className="home-cta"
          >
            <div>
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "11px",
                  color: "#555555",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 16px 0",
                  fontWeight: 300,
                }}
              >
                Available for select projects
              </p>
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "clamp(15px, 1.8vw, 22px)",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  margin: 0,
                  letterSpacing: "0.02em",
                  lineHeight: 1.2,
                }}
              >
                Have something in mind?
              </p>
            </div>
            <Link
              to="/contact"
              style={{
                fontFamily: FF,
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: BLACK,
                backgroundColor: "#FFFFFF",
                textDecoration: "none",
                padding: "12px 28px",
                borderRadius: "100px",
                whiteSpace: "nowrap",
                fontWeight: 300,
                transition: "opacity 0.2s ease",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Get in Touch →
            </Link>
          </section>
        </ScrollReveal>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @media (max-width: 768px) {
          .latest-grid { grid-template-columns: 1fr !important; }
          .home-cta { flex-direction: column !important; align-items: flex-start !important; }
        }
      `}</style>
    </div>
  );
}

/* ── Marquee card (unchanged) ── */
function MarqueeCard({
  img,
}: {
  img: { src: string; label: string; category: string; id: string };
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={`/projects/${img.id}`}
      style={{ textDecoration: "none", flexShrink: 0, display: "block" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          position: "relative",
          width: "520px",
          height: "360px",
          borderRadius: "20px",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        <img
          src={img.src}
          alt={img.label}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(17,17,17,0.35)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            left: "16px",
            backgroundColor: hovered ? BLACK : "rgba(255,255,255,0.92)",
            borderRadius: "100px",
            padding: "6px 16px",
            fontFamily: FF,
            fontSize: "11px",
            fontWeight: 300,
            color: hovered ? "#FFFFFF" : BLACK,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            backdropFilter: "blur(8px)",
            transition: "background-color 0.3s ease, color 0.3s ease",
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <span style={{ color: hovered ? "rgba(255,255,255,0.5)" : MUTED }}>
            {img.category}
          </span>
          <span style={{ color: hovered ? "rgba(255,255,255,0.3)" : "#CCCCCC" }}>
            —
          </span>
          <span>{img.label}</span>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            borderRadius: "100px",
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "scale(1)" : "scale(0.7)",
            transition: "opacity 0.3s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1)",
            fontFamily: FF,
            fontSize: "14px",
            color: BLACK,
          }}
        >
          →
        </div>
      </div>
    </Link>
  );
}

/* ── Project card for the grid ── */
function ProjectCard({
  project,
}: {
  project: { id: string; title: string; category: string; year: string; img: string };
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={`/projects/${project.id}`}
      style={{ textDecoration: "none", display: "block" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/3",
          borderRadius: "20px",
          overflow: "hidden",
          marginBottom: "16px",
        }}
      >
        <img
          src={project.img}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(17,17,17,0.28)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            borderRadius: "100px",
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "scale(1)" : "scale(0.7)",
            transition: "opacity 0.3s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1)",
            fontFamily: FF,
            fontSize: "14px",
            color: BLACK,
          }}
        >
          →
        </div>
      </div>

      {/* Meta */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: FF,
              fontSize: "10px",
              fontWeight: 300,
              color: MUTED,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              margin: "0 0 6px 0",
            }}
          >
            {project.category}
          </p>
          <p
            style={{
              fontFamily: FF,
              fontSize: "14px",
              fontWeight: 700,
              color: BLACK,
              letterSpacing: "0.02em",
              margin: 0,
              transition: "opacity 0.2s ease",
              opacity: hovered ? 0.7 : 1,
            }}
          >
            {project.title}
          </p>
        </div>
        <span
          style={{
            fontFamily: FF,
            fontSize: "11px",
            fontWeight: 300,
            color: MUTED,
            letterSpacing: "0.04em",
          }}
        >
          {project.year}
        </span>
      </div>
    </Link>
  );
}