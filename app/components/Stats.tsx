"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function Stats() {
  useEffect(() => {
    gsap.from(".stat", {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.3,
    });
  }, []);

  return (
    <section className="py-20 bg-black">
      <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8 text-center text-white">
        {["Projects", "Artworks", "Views", "Collaborations"].map((item) => (
          <div key={item} className="stat">
            <h3 className="text-4xl font-bold text-purple-400">120+</h3>
            <p className="text-gray-400">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}