import Reveal from "./Reveal";

const looks = [
  { caption: "Runway", note: "runway still, look 1" },
  { caption: "Editorial", note: "editorial still, look 2" },
  { caption: "Street", note: "street still, look 3" },
  { caption: "Events", note: "event still, look 4" },
];

export default function RunwayTrack() {
  return (
    <section className="px-6 py-20">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">
        Lookbook
      </p>
      <h2 className="mt-4 text-4xl font-black leading-none">
        The runway, in stills.
      </h2>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {looks.map((look) => (
          <div key={look.caption}>
            <Reveal>
              <div
                className="relative aspect-[4/5] border border-ash bg-plaque"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(184,16,31,0.2) 0 1px, transparent 1px 22px)",
                }}
              >
                <p className="absolute bottom-3 left-3 max-w-[85%] text-[10px] font-bold uppercase tracking-widest text-accent">
                  Image placeholder: {look.note}
                </p>
              </div>
            </Reveal>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-stone">
              {look.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
