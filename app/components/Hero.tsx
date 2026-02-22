"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(".hero-title", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out" })
      .from(".hero-sub", { opacity: 0, y: 40, duration: 1 }, "-=0.5")
      .from(".hero-btn", { opacity: 0, scale: 0.8, duration: 0.8 }, "-=0.5")
      .from(".kerala-badge", { opacity: 0, x: -40, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6");

    gsap.utils.toArray(".petal").forEach((el: any, i) => {
      gsap.to(el, {
        y: "random(-30, 30)", x: "random(-20, 20)", rotation: "random(-25, 25)",
        duration: "random(4, 7)", ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.4,
      });
    });

    gsap.to(".kerala-glow", {
      scale: 1.15, opacity: 0.35, duration: 2.5, ease: "sine.inOut", yoyo: true, repeat: -1,
    });
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0d0800 0%, #2d1200 30%, #1a0a00 60%, #0d0800 100%)", fontFamily: "'Georgia', serif" }}
    >
      <div className="absolute inset-0 pointer-events-none z-0" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(180,120,20,0.08) 60px), repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(180,120,20,0.08) 60px)` }} />
      <div className="kerala-glow absolute w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(220,120,20,0.25) 0%, rgba(180,60,0,0.1) 60%, transparent 80%)", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />

      {[{ top: "15%", left: "10%", size: 18 }, { top: "25%", left: "85%", size: 14 }, { top: "70%", left: "12%", size: 12 }, { top: "65%", left: "80%", size: 16 }, { top: "40%", left: "5%", size: 10 }, { top: "50%", left: "90%", size: 13 }].map((p, i) => (
        <div key={i} className="petal absolute pointer-events-none" style={{ top: p.top, left: p.left }}>
          <svg width={p.size} height={p.size * 1.6} viewBox="0 0 20 32" fill="none">
            <ellipse cx="10" cy="16" rx="8" ry="15" fill="rgba(255,140,0,0.55)" />
          </svg>
        </div>
      ))}

      <div className="text-center z-10 px-6 relative">
        <div className="kerala-badge inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-sm" style={{ background: "rgba(200,135,10,0.15)", border: "1px solid rgba(200,135,10,0.4)", color: "#f5c020", letterSpacing: "0.15em" }}>
          <span style={{ fontSize: "18px" }}>🌺</span><span>Kerala Classical Arts</span><span style={{ fontSize: "18px" }}>🌺</span>
        </div>

        <h1 className="hero-title mb-4" style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", fontWeight: 800, color: "white", lineHeight: 1.1, fontFamily: "'Georgia', serif", textShadow: "0 0 60px rgba(220,120,20,0.5)" }}>
          Where Art Meets<br />
          <span style={{ background: "linear-gradient(90deg, #f5c020 0%, #e8821a 50%, #e63946 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Tradition</span>
        </h1>

        <p className="hero-sub max-w-lg mx-auto mb-3" style={{ color: "rgba(255,200,130,0.8)", fontSize: "1.1rem", lineHeight: 1.7, fontStyle: "italic" }}>
          Classical Kerala heritage blended with modern cinematic vision.
        </p>
        <p className="hero-sub mb-8" style={{ color: "rgba(200,135,10,0.7)", fontSize: "0.95rem", letterSpacing: "0.1em" }}>
          കേരളത്തിന്റെ കലാ പൈതൃകം
        </p>

        <button className="hero-btn px-10 py-3.5 rounded-full text-white font-semibold" style={{ background: "linear-gradient(135deg, #c8870a 0%, #e63946 100%)", boxShadow: "0 0 30px rgba(200,135,10,0.4)", fontSize: "1rem", letterSpacing: "0.06em" }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.boxShadow = "0 0 50px rgba(200,135,10,0.7)"; (e.target as HTMLElement).style.transform = "scale(1.05)"; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.boxShadow = "0 0 30px rgba(200,135,10,0.4)"; (e.target as HTMLElement).style.transform = "scale(1)"; }}>
          🎭 Explore
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, #c8870a, #e63946, #c8870a, transparent)" }} />
    </section>
  );
}