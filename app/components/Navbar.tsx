"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -80,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <div
      ref={navRef}
      className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/30 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-widest text-purple-400">
          Kalalayam(logo)
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#home">Home</a>
          <a href="#gallery">Gallery</a>
          <a href="#videos">Videos</a>
          <a href="#about">About</a>
        </div>
      </div>
    </div>
  );
}