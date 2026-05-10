import { Link } from "react-router";
import { ScrollReveal } from "../components/ScrollReveal";

const FF = "'Martian Mono', monospace";
const FB = "'IBM Plex Mono', monospace";
const BLACK = "#111111";
const MUTED = "#999999";
const SUBTLE = "#F5F5F5";

export function About() {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>

      {/* Header */}
      <section
        style={{
          paddingTop: "80px",
          paddingBottom: "64px",
        }}
      >
        <ScrollReveal direction="left">
          <h1
            style={{
              fontFamily: FF,
              fontSize: "clamp(18px, 2.2vw, 28px)",
              fontWeight: 700,
              color: BLACK,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
              margin: 0,
            }}
          >
            About
          </h1>
        </ScrollReveal>
      </section>

      {/* Image placeholder + Bio */}
      <section
        style={{
          paddingBottom: "96px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px",
        }}
        className="about-bio"
      >
        {/* Image placeholder */}
        <ScrollReveal style={{ height: "100%" }}>
          <div
            style={{
              borderRadius: "20px",
              backgroundColor: SUBTLE,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                fontFamily: FF,
                fontSize: "11px",
                color: "#CCCCCC",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 300,
                margin: 0,
              }}
            >
              Photo — Coming Soon
            </p>
          </div>
        </ScrollReveal>

        {/* Bio + Info */}
        <ScrollReveal delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", paddingTop: "8px" }}>
            <div
              style={{
                backgroundColor: SUBTLE,
                borderRadius: "20px",
                padding: "32px",
              }}
            >
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "11px",
                  color: MUTED,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 20px 0",
                  fontWeight: 300,
                }}
              >
                Bio
              </p>
              <p
                style={{
                  fontFamily: FB,
                  fontSize: "13px",
                  color: BLACK,
                  lineHeight: 1.85,
                  margin: "0 0 16px 0",
                  fontWeight: 300,
                }}
              >
                We are a collective of designers, makers, and thinkers united by a single objective: to create objects and systems that are exactly what they need to be — nothing more, nothing less.
              </p>
              <p
                style={{
                  fontFamily: FB,
                  fontSize: "13px",
                  color: MUTED,
                  lineHeight: 1.85,
                  margin: 0,
                  fontWeight: 300,
                }}
              >
                Every person in the studio brings a different discipline to the table, but we move as one. Our shared goal is clarity — in form, in process, in the relationship between a thing and the person who uses it.
              </p>
            </div>

            <div
              style={{
                backgroundColor: SUBTLE,
                borderRadius: "20px",
                padding: "32px",
              }}
            >
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "11px",
                  color: MUTED,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 20px 0",
                  fontWeight: 300,
                }}
              >
                Info
              </p>
              {[
                { label: "Studio", value: "SUBSTRACT" },
                { label: "Location", value: "Milan, Italy" },
                { label: "Practice", value: "Since 2026" },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "12px 0",
                    borderBottom: "1px solid #E8E8E8",
                    gap: "16px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FF,
                      fontSize: "11px",
                      color: MUTED,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      fontWeight: 300,
                    }}
                  >
                    {row.label}
                  </span>
                  <span
                    style={{
                      fontFamily: FF,
                      fontSize: "13px",
                      color: BLACK,
                      fontWeight: 300,
                    }}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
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
          className="about-cta"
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

      <style>{`
        @media (max-width: 768px) {
          .about-header { grid-template-columns: 1fr !important; gap: 24px !important; }
          .about-bio { grid-template-columns: 1fr !important; }
          .about-cta { flex-direction: column !important; align-items: flex-start !important; }
        }
      `}</style>
    </div>
  );
}