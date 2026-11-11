import Header from "../../components/Header";
import Photo from "../../components/Photo";
import PronounCycler from "../../components/PronounCycler";

const sections = [
  {
    title: "Fashion without the box",
    body: "BELOWCLOUD97 designs around the individual rather than a fixed silhouette or a fixed customer. Sample copy; replace with the brand's own words.",
  },
  {
    title: "Made in Kenya",
    body: "Every piece is handled locally, in Nairobi. Sample copy; replace with specific, verified detail about the studio.",
  },
  {
    title: "Craftsmanship",
    body: "From bespoke tailoring to upcycled one-of-ones, the work is handmade rather than mass-produced. Sample copy; replace with real process detail.",
  },
  {
    title: "Sustainability",
    body: "Upcycled pieces treat existing material as raw material rather than waste. Sample copy; replace with substantiated detail only.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <PronounCycler />

      <section className="grid gap-16 border-t border-ash px-6 py-20 lg:grid-cols-2">
        <div className="space-y-12">
          {sections.map((s) => (
            <div key={s.title} className="border-t border-ash pt-6">
              <h2 className="text-2xl font-black">{s.title}</h2>
              <p className="mt-3 max-w-md text-stone">{s.body}</p>
            </div>
          ))}
        </div>
        <Photo note="the people behind the brand" ratio="aspect-[4/5]" />
      </section>

      <section className="px-6 pb-24 text-center">
        <a
          href="/book"
          className="inline-block rounded-full border-2 border-chalk/50 px-7 py-3.5 text-xs font-bold uppercase tracking-widest shadow-[0_5px_0_0_rgba(0,0,0,0.2)]"
        >
          Book a fitting
        </a>
      </section>
    </main>
  );
}
