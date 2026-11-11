import Header from "../../components/Header";
import ProcessBeats from "../../components/ProcessBeats";
import Reveal from "../../components/Reveal";

const pieces = [
  { name: "Reworked Field Jacket", gone: true },
  { name: "Reworked Denim Set", gone: false },
  { name: "Patchwork Overshirt", gone: false },
];

export default function UpcycledPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Upcycled fashion
        </p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none">
          Not waste.
          <br />
          Raw material.
        </h1>
        <p className="mt-6 max-w-lg text-stone">
          One-of-one pieces, reworked from revived materials. Each exists once.
          Nothing here is restocked and nothing is mass-produced.
        </p>
        <ProcessBeats />
      </section>

      <section className="border-t border-ash px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          One of one
        </p>
        <h2 className="mt-4 text-4xl font-black leading-none">The pieces.</h2>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {pieces.map((piece) => (
            <div key={piece.name}>
              <Reveal>
                <div
                  className="relative aspect-[4/5] border border-ash bg-plaque"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, rgba(184,16,31,0.2) 0 1px, transparent 1px 22px)",
                  }}
                >
                  <p className="absolute bottom-3 left-3 max-w-[85%] text-[10px] font-bold uppercase tracking-widest text-accent">
                    Image placeholder: one-of-one piece
                  </p>
                  {piece.gone && (
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 whitespace-nowrap border-2 border-accent bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-accent">
                      Found its person
                    </div>
                  )}
                </div>
              </Reveal>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-stone">
                {piece.name}
              </p>
            </div>
          ))}
        </div>

        <a
          href="/book?service=upcycled"
          className="mt-12 inline-block rounded-full bg-accent px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_5px_0_0_rgba(0,0,0,0.35)]"
        >
          Book an upcycled consultation
        </a>
      </section>
    </main>
  );
}
