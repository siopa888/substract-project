import { useParams, Link } from "react-router";
import { projects } from "../data/projects";

const FF  = "'Martian Mono', monospace";
const FB  = "'IBM Plex Mono', monospace";
const BLACK = "#111111";
const MUTED = "#999999";
const RED   = "#FF2D00";

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  /* ── Not found ── */
  if (!project) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 128px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "40px",
          padding: "80px 40px",
          textAlign: "center",
        }}
      >
        {/* Decorative asterisk */}
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          {[0, 60, 120].map((deg) => (
            <line
              key={deg}
              x1="16" y1="3" x2="16" y2="29"
              stroke={RED}
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 16 16)`}
            />
          ))}
        </svg>

        <div>
          <p
            style={{
              fontFamily: FF,
              fontSize: "10px",
              fontWeight: 300,
              color: MUTED,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              margin: "0 0 14px 0",
            }}
          >
            404 — Not found
          </p>
          <p
            style={{
              fontFamily: FF,
              fontSize: "clamp(18px, 2.4vw, 28px)",
              fontWeight: 700,
              color: BLACK,
              letterSpacing: "0.02em",
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            Project not found.
          </p>
        </div>

        {/* Centered navigation buttons */}
        <NavButtons />
      </div>
    );
  }

  /* ── Project found ── */
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "80px 40px 120px" }}>

      {/* Header */}
      <div style={{ marginBottom: "64px" }}>
        <p
          style={{
            fontFamily: FF,
            fontSize: "10px",
            fontWeight: 300,
            color: MUTED,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            margin: "0 0 20px 0",
          }}
        >
          {project.category} — {project.year}
        </p>
        <h1
          style={{
            fontFamily: FF,
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 700,
            color: BLACK,
            letterSpacing: "0.01em",
            margin: "0 0 32px 0",
            lineHeight: 1.1,
          }}
        >
          {project.title}
        </h1>

        {/* Divider */}
        <div style={{ width: "40px", height: "2px", backgroundColor: RED, borderRadius: "2px" }} />
      </div>

      {/* Project image */}
      <div
        style={{
          width: "100%",
          aspectRatio: "16/9",
          borderRadius: "20px",
          overflow: "hidden",
          marginBottom: "48px",
          backgroundColor: "#F5F5F5",
        }}
      >
        <img
          src={project.img}
          alt={project.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: FB,
          fontSize: "clamp(14px, 1.4vw, 17px)",
          fontWeight: 300,
          color: BLACK,
          lineHeight: 1.75,
          letterSpacing: "0.01em",
          margin: "0 0 80px 0",
        }}
      >
        {project.description}
      </p>

      {/* Divider */}
      <div
        style={{
          width: "100%",
          height: "1px",
          backgroundColor: "#EBEBEB",
          marginBottom: "48px",
        }}
      />

      {/* Centered navigation buttons */}
      <NavButtons />
    </div>
  );
}

/* ── Shared back-navigation block ── */
function NavButtons() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
      }}
    >
      <NavLink to="/projects" label="← Return to Projects" primary />
      <NavLink to="/" label="← Return to Home" primary={false} />
    </div>
  );
}

function NavLink({
  to,
  label,
  primary,
}: {
  to: string;
  label: string;
  primary: boolean;
}) {
  return (
    <Link
      to={to}
      style={{
        display: "inline-block",
        fontFamily: FF,
        fontSize: "11px",
        fontWeight: 300,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        textDecoration: "none",
        padding: primary ? "12px 32px" : "0",
        borderRadius: primary ? "100px" : "0",
        backgroundColor: primary ? BLACK : "transparent",
        color: primary ? "#FFFFFF" : MUTED,
        border: primary ? "none" : "none",
        transition: "opacity 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {label}
    </Link>
  );
}
