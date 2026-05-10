import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { CursorDot } from "./components/CursorDot";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function Root() {
  return (
    <>
      <style>{`
        html, body {
          background-color: #FFFFFF !important;
          margin: 0;
          padding: 0;
        }
        * {
          box-sizing: border-box;
        }
        ::selection {
          background-color: #111111;
          color: #FFFFFF;
        }
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: #FFFFFF;
        }
        ::-webkit-scrollbar-thumb {
          background: #CCCCCC;
          border-radius: 100px;
        }
      `}</style>

      <ScrollToTop />
      <ScrollProgress />
      <CursorDot />

      <div
        style={{
          backgroundColor: "#FFFFFF",
          color: "#111111",
          minHeight: "100vh",
          fontFamily: "'Futura', 'Futura PT', 'Jost', sans-serif",
        }}
      >
        <Navigation />
        <main style={{ paddingTop: "64px" }}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}