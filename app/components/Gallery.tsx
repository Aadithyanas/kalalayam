"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const videos = [
  { url: "https://www.youtube.com/embed/1FrYb1vC8V", title: "Classical Figure Drawing", desc: "Master anatomy and human proportion in the academic tradition." },
  { url: "https://www.youtube.com/embed/kxopViU98o", title: "Portrait Drawing — Old Masters", desc: "Study chiaroscuro and form from Renaissance techniques." },
  { url: "https://www.youtube.com/embed/2Vv-BfVo4g", title: "Charcoal Life Drawing", desc: "Tonal rendering and value studies in charcoal." },
  { url: "https://www.youtube.com/embed/LXb3EKWInQ", title: "Classical Still Life Sketching", desc: "Observe, measure, and render objects with academic precision." },
  { url: "https://www.youtube.com/embed/fLexgOsZu0", title: "Pencil Shading Techniques", desc: "Hatching, cross-hatching, and blending for realism." },
  { url: "https://www.youtube.com/embed/ysz5SPUM-U", title: "Gesture Drawing Fundamentals", desc: "Capture movement and energy in quick life sketches." },
  { url: "https://www.youtube.com/embed/4MJ_OQ6ICo", title: "Academic Portrait in Graphite", desc: "Step-by-step classical portrait construction from block-in to finish." },
  { url: "https://www.youtube.com/embed/IJuExjBM5E", title: "Drapery Drawing — Classical Style", desc: "Rendering folds and fabric as taught in the ateliers of Europe." },
  { url: "https://www.youtube.com/embed/Hbw_8JdUkk", title: "The Bargue Drawing Method", desc: "Copy from plaster casts using the 19th-century atelier system." },
  { url: "https://www.youtube.com/embed/WGd8oaWe6w", title: "Ink & Quill Line Drawing", desc: "Classical pen technique — cross-hatching for depth and texture." },
  { url: "https://www.youtube.com/embed/fCBkLXnpXQ", title: "Head Drawing — Reilly Method", desc: "Construct the head using Frank Reilly's classical approach." },
  { url: "https://www.youtube.com/embedu_Wd1LHDFIQ", title: "Classical Landscape Sketching", desc: "Plein air tradition — draw nature with academic observation." },
];

export default function Gallery() {
  useEffect(() => {
    gsap.from(".gallery-section", {
      scrollTrigger: {
        trigger: ".gallery-section",
        start: "top 85%",
      },
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
    });

    // Animate cards inside the scrollable container on mount
    gsap.from(".video-card", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.3,
    });
  }, []);

  return (
    <section
      className="gallery-section"
      style={{
        background: "linear-gradient(180deg, #0d0800 0%, #1a0e00 100%)",
        // Fixed height — does NOT grow with content
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "48px 24px 32px",
        fontFamily: "'Georgia', serif",
        overflow: "hidden",
      }}
    >
      {/* Section header — fixed, doesn't scroll */}
      <div style={{ textAlign: "center", marginBottom: "28px", flexShrink: 0 }}>
        <p
          style={{
            color: "#c8870a",
            letterSpacing: "0.2em",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          — Classical Atelier —
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
            fontWeight: 800,
            color: "white",
            textShadow: "0 0 40px rgba(200,135,10,0.4)",
            marginBottom: "8px",
          }}
        >
          Drawing{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #f5c020, #e8821a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Inspiration
          </span>
        </h2>
        <p style={{ color: "rgba(200,160,80,0.65)", fontSize: "0.9rem", fontStyle: "italic", marginBottom: "10px" }}>
          Classical drawing, old-master techniques & academic fine art
        </p>
        <div
          style={{
            width: "60px",
            height: "2px",
            background: "linear-gradient(90deg, transparent, #c8870a, transparent)",
            margin: "0 auto",
          }}
        />
        {/* Scroll hint */}
        <p style={{ color: "rgba(200,135,10,0.4)", fontSize: "0.7rem", letterSpacing: "0.12em", marginTop: "8px" }}>
          ↕ scroll inside to explore all {videos.length} videos
        </p>
      </div>

      {/* Scrollable grid container */}
      <div
        className="gallery-wrapper"
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          // Custom scrollbar
          scrollbarWidth: "thin",
          scrollbarColor: "#c8870a #1a0e00",
          paddingRight: "8px",
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* Inner grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "22px",
            paddingBottom: "16px",
          }}
        >
          {videos.map((video, i) => (
            <div
              key={i}
              className="video-card"
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(200,135,10,0.2)",
                boxShadow: "0 4px 30px rgba(0,0,0,0.5)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-5px)";
                el.style.boxShadow = "0 16px 50px rgba(200,135,10,0.25)";
                el.style.borderColor = "rgba(200,135,10,0.5)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 4px 30px rgba(0,0,0,0.5)";
                el.style.borderColor = "rgba(200,135,10,0.2)";
              }}
            >
              {/* Video embed */}
              <div style={{ position: "relative", paddingTop: "56.25%", background: "#111" }}>
                <iframe
                  src={video.url}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                />
              </div>

              {/* Card info */}
              <div style={{ padding: "14px 18px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "5px" }}>
                  <span style={{ color: "#c8870a", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                    Classical Art
                  </span>
                  <span style={{ color: "rgba(200,135,10,0.3)", fontSize: "0.68rem" }}>
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 style={{ color: "white", fontSize: "0.95rem", fontWeight: 700, marginBottom: "5px" }}>
                  {video.title}
                </h3>
                <p style={{ color: "rgba(200,160,80,0.65)", fontSize: "0.82rem", lineHeight: 1.5, fontStyle: "italic" }}>
                  {video.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade gradient to hint more content below */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: 0,
          right: 0,
          height: "60px",
          background: "linear-gradient(to top, #1a0e00, transparent)",
          pointerEvents: "none",
        }}
      />
    </section>
  );
}