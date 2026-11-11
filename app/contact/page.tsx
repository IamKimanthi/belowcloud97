import Header from "../../components/Header";
import ContactForm from "../../components/ContactForm";

const channels = [
  {
    label: "WhatsApp",
    value: "Message us directly",
    href: "https://wa.me/254700000000",
  },
  {
    label: "Instagram",
    value: "@_belowcloud97",
    href: "https://instagram.com/_belowcloud97",
  },
  {
    label: "Email",
    value: "hello@belowcloud97.com",
    href: "mailto:hello@belowcloud97.com",
  },
  { label: "Phone", value: "+254 700 000 000", href: "tel:+254700000000" },
  { label: "Location", value: "Marsabit Plaza, Nairobi, Kenya", href: "" },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Contact
        </p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none">
          Start a conversation.
        </h1>
        <p className="mt-6 max-w-lg text-stone">
          Looking to book a fitting? Go straight to{" "}
          <a href="/book" className="text-accent underline underline-offset-4">
            booking
          </a>
          . This page is for everything else: press, collaborations and general
          questions.
        </p>

        <div className="mt-16 grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <dl className="space-y-8">
            {channels.map((c) => (
              <div key={c.label} className="border-t border-ash pt-6">
                <dt className="text-[11px] font-bold uppercase tracking-widest text-accent">
                  {c.label}
                </dt>
                <dd className="mt-2 text-2xl font-black">
                  {c.href ? (
                    <a href={c.href} className="hover:text-accent">
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
