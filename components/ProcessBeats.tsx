"use client";

import { useEffect, useRef, useState } from "react";

const beats = ["Source", "Reimagine", "Rework", "Recreate"];

export default function ProcessBeats() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          beats.forEach((_, i) => {
            setTimeout(() => setLit(i + 1), i * 450);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-10 grid gap-4 md:grid-cols-4">
      {beats.map((beat, i) => (
        <div
          key={beat}
          className="border p-6 transition-all duration-500"
          style={{
            opacity: lit > i ? 1 : 0.3,
            transform: lit > i ? "translateY(0)" : "translateY(12px)",
            borderColor: lit > i ? "#b8101f" : "#e2dcd6",
          }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            0{i + 1}
          </p>
          <p className="mt-3 text-2xl font-black">{beat}</p>
        </div>
      ))}
    </div>
  );
}
