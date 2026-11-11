"use client";

import { useRef, useState } from "react";

export default function Hero({
  onSettle,
}: {
  onSettle: (mode: "workshop" | "runway") => void;
}) {
  const stageRef = useRef<HTMLElement>(null);
  const [split, setSplit] = useState(12);
  const [dragging, setDragging] = useState(false);

  const speed = dragging ? "0ms" : "320ms";

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging || !stageRef.current) return;
    const box = stageRef.current.getBoundingClientRect();
    const percent = ((e.clientX - box.left) / box.width) * 100;
    setSplit(Math.max(0, Math.min(100, percent)));
  }

  function onPointerUp() {
    if (!dragging) return;
    setDragging(false);
    const snapped = split > 50 ? 100 : 0;
    setSplit(snapped);
    onSettle(snapped === 100 ? "runway" : "workshop");
  }

  return (
    <section ref={stageRef} className="relative h-[80vh] overflow-hidden">
      {/* LAYER 1: the runway, always underneath */}
      <div className="absolute inset-0 bg-coal">
        <div className="absolute left-[5%] top-[9%]">
          <div className="h-[2px] w-36 bg-ash">
            <div className="h-full w-[22%] bg-chalk" />
          </div>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-stone">
            Look 04 / 24
          </p>
        </div>
        <div
          className="absolute left-[8%] top-[20%] h-72 w-36 bg-plaque"
          style={{
            clipPath:
              "polygon(48% 0%,38% 16%,40% 60%,32% 100%,68% 100%,60% 60%,62% 16%)",
          }}
        />
        <h2 className="absolute bottom-[26%] left-[5%] text-3xl font-black uppercase leading-none">
          On the
          <br />
          body.
        </h2>
      </div>

      {/* LAYER 2: the workshop, sitting on top and cut by the divider */}
      <div
        className="absolute inset-0 bg-concrete"
        style={{
          clipPath: `polygon(${split}% 0, 100% 0, 100% 100%, ${split}% 100%)`,
          transition: `clip-path ${speed} ease`,
        }}
      >
        <p className="absolute right-[5%] top-[10%] text-7xl font-black text-chalk">
          01
        </p>
        <span className="absolute right-[5%] top-[40%] rotate-2 bg-yellow px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
          Made by hand
        </span>
        <h1 className="absolute right-[5%] top-[50%] text-right text-4xl font-black uppercase leading-none text-chalk">
          Raw
          <br />
          material.
        </h1>
        <p className="absolute bottom-[26%] right-[5%] text-[10px] font-bold uppercase tracking-widest text-[#2a2a28]">
          Workshop, Nairobi
        </p>
      </div>

      {/* The pleated curtain strip that travels with the divider */}
      <div
        className="pointer-events-none absolute bottom-0 top-0 z-10 w-11"
        style={{
          left: `calc(${split}% - 1.4rem)`,
          transition: `left ${speed} ease`,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.34) 0 4px, rgba(255,255,255,0.1) 4px 8px, rgba(0,0,0,0.2) 8px 12px, rgba(255,255,255,0.06) 12px 16px)",
          boxShadow:
            "-8px 0 12px rgba(0,0,0,0.35), 8px 0 12px rgba(0,0,0,0.35)",
        }}
      />

      {/* The hand handle, the only part you can drag */}
      <div
        role="slider"
        aria-label="Drag right for the runway, left for the workshop"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="absolute top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 touch-none cursor-grab items-center justify-center rounded-full border-2 border-coal bg-chalk shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
        style={{
          left: `clamp(2.6rem, ${split}%, calc(100% - 2.6rem))`,
          width: dragging ? "4.75rem" : "4.25rem",
          height: dragging ? "4.75rem" : "4.25rem",
          transition: `left ${speed} ease, width 180ms ease, height 180ms ease`,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 text-coal"
          aria-hidden="true"
        >
          <path d="M8 12.5V6a1.4 1.4 0 0 1 2.8 0v5.5" />
          <path d="M10.8 11.5V4.6a1.4 1.4 0 0 1 2.8 0v6.9" />
          <path d="M13.6 11.5V6a1.4 1.4 0 0 1 2.8 0v6.2" />
          <path d="M16.4 12.2V8.6a1.4 1.4 0 0 1 2.8 0V15a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-5.2-3l-1.7-3a1.5 1.5 0 0 1 .6-2.1c.8-.4 1.7-.1 2.2.6l1.1 1.6" />
        </svg>
      </div>

      {/* Hint and buttons at the bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-4 pb-8">
        <p className="text-[10px] font-bold uppercase tracking-widest text-stone">
          Drag right for the runway, left for the workshop
        </p>
        <div className="pointer-events-auto flex gap-3">
          <a
            href="/book"
            className="rounded-full bg-chalk px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-coal shadow-[0_5px_0_0_rgba(0,0,0,0.35)]"
          >
            Book a fitting
          </a>
          <a
            href="/collections"
            className="rounded-full border-2 border-chalk/50 bg-plaque/50 px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-chalk shadow-[0_5px_0_0_rgba(0,0,0,0.4)]"
          >
            See the work
          </a>
        </div>
      </div>
    </section>
  );
}
