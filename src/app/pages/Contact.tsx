import { useState } from "react";

const FF = "'Martian Mono', monospace";
const FB = "'IBM Plex Mono', monospace";
const BLACK = "#111111";
const MUTED = "#999999";
const SUBTLE = "#F5F5F5";

/* ─── Main component ─── */
export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", otherSubject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    fontFamily: FF,
    fontSize: "14px",
    fontWeight: 300,
    color: BLACK,
    backgroundColor: focused === field ? "#FFFFFF" : SUBTLE,
    border: `2px solid ${focused === field ? BLACK : "transparent"}`,
    borderRadius: "12px",
    padding: "14px 16px",
    width: "100%",
    outline: "none",
    transition: "all 0.2s ease",
    lineHeight: 1.5,
    appearance: "none" as const,
    WebkitAppearance: "none" as const,
  });

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>

      {/* Header */}
      <section
        style={{
          paddingTop: "80px",
          paddingBottom: "64px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "end",
        }}
        className="contact-header"
      >
        <div>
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
            Contact
          </h1>
        </div>
        <div />
      </section>

      {/* Main content — Form left, Info right */}
      <section
        style={{
          paddingTop: "64px",
          paddingBottom: "96px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        {/* Left: Form */}
        <div>
          {submitted ? (
            <div
              style={{
                backgroundColor: SUBTLE,
                borderRadius: "20px",
                padding: "48px 40px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  backgroundColor: BLACK,
                  borderRadius: "100px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px auto",
                  fontSize: "24px",
                  color: "#FFFFFF",
                }}
              >
                ✓
              </div>
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "16px",
                  fontWeight: 700,
                  color: BLACK,
                  margin: "0 0 12px 0",
                  letterSpacing: "0.02em",
                }}
              >
                Received.
              </p>
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "13px",
                  color: MUTED,
                  lineHeight: 1.8,
                  margin: 0,
                  fontWeight: 300,
                }}
              >
                I'll read your message and reply within two working days,
                if the project is a good fit.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <p
                style={{
                  fontFamily: FF,
                  fontSize: "11px",
                  color: MUTED,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 32px 0",
                  fontWeight: 300,
                }}
              >
                Send a Message
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  { name: "name", label: "Your name", type: "text" },
                  { name: "email", label: "Email address", type: "email" },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      style={{
                        fontFamily: FF,
                        fontSize: "10px",
                        color: focused === field.name ? BLACK : MUTED,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        display: "block",
                        marginBottom: "8px",
                        transition: "color 0.2s ease",
                        fontWeight: 300,
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused(null)}
                      required
                      style={inputStyle(field.name)}
                    />
                  </div>
                ))}

                <div>
                  <label
                    style={{
                      fontFamily: FF,
                      fontSize: "10px",
                      color: focused === "subject" ? BLACK : MUTED,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "8px",
                      transition: "color 0.2s ease",
                      fontWeight: 300,
                    }}
                  >
                    Type of work
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    required
                    style={{
                      ...inputStyle("subject"),
                      cursor: "pointer",
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23999999'/%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 16px center",
                      paddingRight: "36px",
                    }}
                  >
                    <option value="">Select a category</option>
                    <option value="design-system">Design System</option>
                    <option value="product-design">Product Design</option>
                    <option value="industrial">Industrial Design</option>
                    <option value="environmental">Environmental / Wayfinding</option>
                    <option value="other">Other</option>
                  </select>

                  {/* Other — text input */}
                  {formData.subject === "other" && (
                    <div style={{ marginTop: "12px" }}>
                      <label
                        style={{
                          fontFamily: FF,
                          fontSize: "10px",
                          color: focused === "otherSubject" ? BLACK : MUTED,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: "8px",
                          transition: "color 0.2s ease",
                          fontWeight: 300,
                        }}
                      >
                        Please specify
                      </label>
                      <input
                        type="text"
                        name="otherSubject"
                        value={formData.otherSubject}
                        onChange={handleChange}
                        onFocus={() => setFocused("otherSubject")}
                        onBlur={() => setFocused(null)}
                        required
                        placeholder="Describe your project type"
                        style={{
                          ...inputStyle("otherSubject"),
                          "::placeholder": { color: MUTED },
                        } as React.CSSProperties}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label
                    style={{
                      fontFamily: FF,
                      fontSize: "10px",
                      color: focused === "message" ? BLACK : MUTED,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "8px",
                      transition: "color 0.2s ease",
                      fontWeight: 300,
                    }}
                  >
                    About the project
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    required
                    rows={5}
                    style={{
                      ...inputStyle("message"),
                      resize: "none",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    fontFamily: FF,
                    fontSize: "13px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#FFFFFF",
                    backgroundColor: BLACK,
                    border: "none",
                    padding: "16px 40px",
                    borderRadius: "100px",
                    cursor: "pointer",
                    alignSelf: "flex-start",
                    transition: "opacity 0.2s ease, transform 0.2s ease",
                    fontWeight: 300,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "scale(0.98)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1)"; }}
                >
                  Send Message →
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          {/* Direct */}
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
                margin: "0 0 24px 0",
                fontWeight: 300,
              }}
            >
              Direct
            </p>
            {[
              { label: "Email", value: "anna@mikkelsen.studio" },
              { label: "Location", value: "Milan, Italy" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "14px 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "16px",
                  borderBottom: "1px solid #EBEBEB",
                }}
              >
                <span style={{ fontFamily: FF, fontSize: "11px", color: MUTED, letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 300 }}>
                  {item.label}
                </span>
                <span style={{ fontFamily: FF, fontSize: "13px", color: BLACK, fontWeight: 300 }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Elsewhere */}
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
                margin: "0 0 24px 0",
                fontWeight: 300,
              }}
            >
              Elsewhere
            </p>
            {[
              { label: "LinkedIn", value: "/in/annamikkelsen" },
              { label: "Read.cv", value: "@annamikkelsen" },
              { label: "Dribbble", value: "@annamikkelsen" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "14px 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "16px",
                  borderBottom: "1px solid #EBEBEB",
                }}
              >
                <span style={{ fontFamily: FF, fontSize: "11px", color: MUTED, letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 300 }}>
                  {item.label}
                </span>
                <span style={{ fontFamily: FF, fontSize: "13px", color: BLACK, fontWeight: 300 }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-header { grid-template-columns: 1fr !important; gap: 24px !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </div>
  );
}