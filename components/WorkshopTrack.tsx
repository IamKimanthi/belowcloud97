import Services from "./Services";

export default function WorkshopTrack() {
  return (
    <>
      <Services />
      <section className="bg-concrete px-6 py-20 text-[#2a2a28]">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Brand philosophy
        </p>
        <h2 className="mt-4 max-w-xl text-3xl font-black leading-tight">
          Clothing built around the individual, not a category.
        </h2>
        <p className="mt-6 max-w-md">
          Made by hand rather than mass-produced: every piece made in Kenya, for
          a person, not a size chart.
        </p>
      </section>
    </>
  );
}
