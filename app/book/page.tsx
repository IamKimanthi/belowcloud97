import Header from "../../components/Header";
import BookingForm from "../../components/BookingForm";

const steps = [
  {
    title: "You submit the form.",
    text: "A confirmation lands in your inbox right away.",
  },
  {
    title: "We reply within a day or two",
    text: "to confirm the time, or suggest another.",
  },
  {
    title: "You come in for the fitting.",
    text: "No payment or commitment before that.",
  },
];

export default function BookPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Book
        </p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none">
          Book a fitting.
        </h1>
        <p className="mt-6 max-w-lg text-stone">
          This is a showcase, not a shop. Nothing here can be bought off the
          page. Every piece starts the same way: a real fitting, in the studio.
        </p>

        <div className="mt-12">
          <BookingForm />
        </div>

        <div className="mt-20 border-t border-ash pt-12">
          <h2 className="text-3xl font-black">What happens next.</h2>
          <ol className="mt-8 space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-stone">
                  <strong className="text-chalk">{step.title}</strong>{" "}
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
