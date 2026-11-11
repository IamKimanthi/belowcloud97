"use client";

import { useState } from "react";
import Hero from "./Hero";
import WorkshopTrack from "./WorkshopTrack";
import RunwayTrack from "./RunwayTrack";

type Mode = "workshop" | "runway";

export default function HomeExperience() {
  const [mode, setMode] = useState<Mode>("workshop");

  const other: Mode = mode === "workshop" ? "runway" : "workshop";
  const label =
    other === "runway"
      ? "See it on the runway instead"
      : "See how it's made instead";

  return (
    <>
      <Hero onSettle={setMode} />

      {mode === "workshop" ? <WorkshopTrack /> : <RunwayTrack />}

      <div className="border-t border-ash px-6 py-16 text-center">
        <button
          type="button"
          onClick={() => setMode(other)}
          className="rounded-full border-2 border-ash bg-plaque/50 px-6 py-3.5 text-[11px] font-bold uppercase tracking-widest text-stone shadow-[0_5px_0_0_rgba(0,0,0,0.4)] hover:border-yellow hover:text-yellow"
        >
          {label}
        </button>
      </div>
    </>
  );
}
