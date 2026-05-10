const FF = "'Martian Mono', monospace";

export function Footer() {
  return (
    <footer
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "48px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span
        style={{
          fontFamily: FF,
          fontSize: "11px",
          color: "#AAAAAA",
          letterSpacing: "0.04em",
          fontWeight: 300,
        }}
      >
        © 2026 SUBSTRACT
      </span>
      <span
        style={{
          fontFamily: FF,
          fontSize: "11px",
          color: "#AAAAAA",
          letterSpacing: "0.04em",
          fontWeight: 300,
        }}
      >
        Milan, IT
      </span>
    </footer>
  );
}