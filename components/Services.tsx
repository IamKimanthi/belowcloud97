import { services } from "../data/services";

export default function Services() {
  return (
    <section className="px-6 py-20">
      <p className="text-xs font-bold uppercase tracking-widest text-yellow">
        What we do
      </p>
      <h2 className="mt-4 max-w-2xl text-4xl font-black leading-none">
        Four ways into the world of BELOWCLOUD97.
      </h2>

      <div className="mt-16">
        {services.map((service, index) => (
          <div
            key={service.name}
            className="grid items-center gap-10 border-t border-ash py-14 md:grid-cols-2 md:gap-16"
          >
            {/* The photo placeholder */}
            <div
              className={
                "relative aspect-[4/3] border border-ash bg-plaque " +
                (index % 2 === 1 ? "md:order-2" : "")
              }
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(184,16,31,0.2) 0 1px, transparent 1px 22px)",
              }}
            >
              <p className="absolute bottom-4 left-4 max-w-[80%] text-[10px] font-bold uppercase tracking-widest text-yellow">
                Image placeholder: {service.photoNote}
              </p>
            </div>

            {/* The text */}
            <div className={index % 2 === 1 ? "md:order-1" : ""}>
              <p className="text-xs font-bold uppercase tracking-widest text-yellow">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-3xl font-black">{service.name}</h3>
              <p className="mt-5 max-w-md text-stone">{service.description}</p>
              <ul className="mt-6 space-y-2 text-[11px] font-bold uppercase tracking-widest text-stone">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a
                href={service.href}
                className="mt-7 inline-block text-xs font-bold uppercase tracking-widest text-yellow underline underline-offset-8"
              >
                Explore
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
