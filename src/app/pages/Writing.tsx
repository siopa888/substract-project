import { useState } from "react";
import { motion } from "motion/react";
import { ScrollReveal, StaggerReveal, StaggerItem } from "../components/ScrollReveal";

const FF = "'Martian Mono', monospace";
const FB = "'IBM Plex Mono', monospace";
const BLACK = "#111111";
const MUTED = "#999999";
const SUBTLE = "#F5F5F5";

const articles = [
  { id: 1, title: "The Discipline of Restraint in Product Design", date: "March 12, 2025", description: "Why the hardest design decisions involve subtraction, not addition.", readTime: "8 min", category: "Practice" },
  { id: 2, title: "What Dieter Rams Gets Wrong About Today's Software", date: "January 28, 2025", description: "Revisiting the ten principles through the lens of digital interaction design.", readTime: "12 min", category: "Theory" },
  { id: 3, title: "On the Ethics of Design Systems", date: "November 4, 2024", description: "When shared components enforce shared assumptions — and why that matters.", readTime: "6 min", category: "Systems" },
  { id: 4, title: "Typography as Information Architecture", date: "September 17, 2024", description: "How type hierarchy communicates structure before content is read.", readTime: "9 min", category: "Typography" },
  { id: 5, title: "Designing for Durability", date: "July 2, 2024", description: "Products should outlast trends. A case for timeless interaction patterns.", readTime: "7 min", category: "Practice" },
  { id: 6, title: "The Grid as a Moral Framework", date: "May 14, 2024", description: "Order, constraint, and the Modernist belief that structure produces freedom.", readTime: "10 min", category: "Theory" },
  { id: 7, title: "Against Dark Mode", date: "February 29, 2024", description: "A contrarian argument for why the light mode default is often the right choice.", readTime: "5 min", category: "Opinion" },
  { id: 8, title: "Notes on a Design Residency in Copenhagen", date: "December 1, 2023", description: "Three weeks in a Scandinavian studio and what I brought back.", readTime: "11 min", category: "Notes" },
  { id: 9, title: "Process Without Performance", date: "October 8, 2023", description: "The design process is private. What you show the client is a decision.", readTime: "6 min", category: "Practice" },
];

const categories = ["All", "Practice", "Theory", "Systems", "Typography", "Opinion", "Notes"];

export function Writing() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered = activeFilter === "All"
    ? articles
    : articles.filter((a) => a.category === activeFilter);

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
        className="writing-header"
      >
        <ScrollReveal direction="left">
          <div>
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
              Essays & Notes — 2023–2025
            </p>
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
              Writing
            </h1>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <p
            style={{
              fontFamily: FB,
              fontSize: "13px",
              color: MUTED,
              lineHeight: 1.8,
              margin: 0,
              paddingBottom: "8px",
              fontWeight: 300,
            }}
          >
            Thinking out loud about design practice, theory,
            and the discipline of making things clearly.
            Published irregularly, revised often.
          </p>
        </ScrollReveal>
      </section>

      {/* Filter */}
      <ScrollReveal>
        <section
          style={{
            paddingBottom: "40px",
            display: "flex",
            gap: "8px",
            overflowX: "auto",
            flexWrap: "wrap",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                fontFamily: FF,
                fontSize: "11px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: activeFilter === cat ? "#FFFFFF" : MUTED,
                background: activeFilter === cat ? BLACK : SUBTLE,
                border: "none",
                padding: "8px 20px",
                borderRadius: "100px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                fontWeight: 300,
              }}
            >
              {cat}
            </button>
          ))}
        </section>
      </ScrollReveal>

      {/* Article List */}
      <section style={{ paddingBottom: "96px" }}>
        <StaggerReveal style={{ display: "flex", flexDirection: "column", gap: "12px" }} stagger={0.06}>
          {filtered.map((article, index) => (
            <StaggerItem key={article.id}>
              <ArticleCard
                article={article}
                index={index}
                hovered={hoveredId === article.id}
                onMouseEnter={() => setHoveredId(article.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .writing-header { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </div>
  );
}

function ArticleCard({
  article,
  index,
  hovered,
  onMouseEnter,
  onMouseLeave,
}: {
  article: typeof articles[0];
  index: number;
  hovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      animate={{ backgroundColor: hovered ? SUBTLE : "#FFFFFF" }}
      transition={{ duration: 0.2 }}
      style={{
        borderRadius: "16px",
        padding: "28px 32px",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "48px 1fr auto",
          gap: "24px",
          alignItems: "center",
        }}
        className="article-row-inner"
      >
        {/* Index */}
        <motion.span
          animate={{ color: hovered ? BLACK : "#CCCCCC" }}
          transition={{ duration: 0.2 }}
          style={{
            fontFamily: FF,
            fontSize: "13px",
            letterSpacing: "0.04em",
            fontWeight: 300,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>

        {/* Content */}
        <div>
          <h2
            style={{
              fontFamily: FF,
              fontSize: "13px",
              fontWeight: 700,
              color: BLACK,
              margin: "0 0 6px 0",
              letterSpacing: "0.02em",
              lineHeight: 1.2,
            }}
          >
            {article.title}
          </h2>
          <p
            style={{
              fontFamily: FB,
              fontSize: "13px",
              color: MUTED,
              lineHeight: 1.7,
              margin: 0,
              fontWeight: 300,
            }}
          >
            {article.description}
          </p>
        </div>

        {/* Meta */}
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <p style={{ fontFamily: FF, fontSize: "11px", color: MUTED, margin: "0 0 6px 0", whiteSpace: "nowrap", fontWeight: 300 }}>
            {article.date}
          </p>
          <motion.span
            animate={{
              backgroundColor: hovered ? SUBTLE : SUBTLE,
              color: hovered ? MUTED : MUTED,
            }}
            transition={{ duration: 0.2 }}
            style={{
              fontFamily: FF,
              fontSize: "10px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "3px 10px",
              borderRadius: "100px",
              display: "inline-block",
              fontWeight: 300,
            }}
          >
            {article.category}
          </motion.span>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .article-row-inner {
            grid-template-columns: 40px 1fr !important;
            gap: 12px !important;
          }
          .article-row-inner > :last-child {
            display: none;
          }
        }
      `}</style>
    </motion.div>
  );
}