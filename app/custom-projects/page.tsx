import Header from "../../components/Header";
import Photo from "../../components/Photo";
import CustomProjectForm from "../../components/CustomProjectForm";

const categories = [
  "Editorial looks",
  "Performance outfits",
  "Stage costumes",
  "Creative collaborations",
  "Special occasions",
  "Experimental garments",
  "Brand collaborations",
  "Fashion shoots",
];

export default function CustomProjectsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Custom projects
        </p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none">
          Have an idea?
          <br />
          Let us make it real.
        </h1>
        <p className="mt-6 max-w-xl text-stone">
          Concept-based, experimental fashion, handcrafted to a client vision
          rather than a catalogue.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {categories.map((c) => (
            <li
              key={c}
              className="rounded-full border border-ash px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-stone"
            >
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-ash px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Portfolio
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <Photo key={n} note={"custom project " + n} ratio="aspect-[3/4]" />
          ))}
        </div>
      </section>

      <section className="border-t border-ash px-6 py-20">
        <h2 className="mb-10 text-4xl font-black">Start a project.</h2>
        <CustomProjectForm />
      </section>
    </main>
  );
}
