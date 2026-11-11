import Header from "../../components/Header";
import Photo from "../../components/Photo";

const steps = [
  {
    n: "01",
    title: "Consultation",
    body: "A conversation about the piece, the person and the occasion.",
  },
  {
    n: "02",
    title: "Design",
    body: "Silhouette, fabric and details are worked out together.",
  },
  {
    n: "03",
    title: "Fitting",
    body: "The garment is shaped to the body, not the other way round.",
  },
  {
    n: "04",
    title: "Craft",
    body: "Cut and constructed by hand in the Nairobi studio.",
  },
  {
    n: "05",
    title: "Collection",
    body: "The finished piece is fitted a final time and handed over.",
  },
];

const garments = ["Suits", "Jackets", "Trousers", "Shirts"];

export default function BespokePage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Bespoke
        </p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none">
          Made for you.
          <br />
          Not for a category.
        </h1>
        <p className="mt-6 max-w-xl text-stone">
          Bespoke tailoring, appointment-based, handcrafted in Nairobi. Suits,
          jackets, trousers, shirts, sets and experimental garments: classic or
          gender-neutral, designed beyond category.
        </p>
      </section>

      <section className="border-t border-ash px-6 py-20">
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li key={step.n}>
              <p className="text-3xl font-black text-accent">{step.n}</p>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-widest">
                {step.title}
              </p>
              <p className="mt-2 text-sm text-stone">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-ash px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Example work
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {garments.map((g) => (
            <div key={g}>
              <Photo note={"bespoke " + g.toLowerCase()} ratio="aspect-[3/4]" />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-stone">
                {g}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ash px-6 py-20 text-center">
        <h2 className="text-4xl font-black">Ready for a fitting?</h2>
        <p className="mx-auto mt-6 max-w-md text-stone">
          Consultations are booked appointment by appointment. Tell us what you
          are after and we will take it from there.
        </p>
        <a
          href="/book?service=bespoke"
          className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_5px_0_0_rgba(0,0,0,0.35)]"
        >
          Book a bespoke consultation
        </a>
      </section>
    </main>
  );
}
