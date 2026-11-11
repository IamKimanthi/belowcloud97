"use client";

import { useEffect, useState } from "react";

const pronouns = ["he", "they", "she", "them"];

export default function PronounCycler() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % pronouns.length);
        setVisible(true);
      }, 260);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="px-6 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">
        About
      </p>
      <h2 className="mt-4 text-5xl font-black leading-none">
        Fashion beyond{" "}
        <span
          className="inline-block min-w-[5ch] text-accent transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {pronouns[index]}
        </span>
        .
      </h2>
    </section>
  );
}
