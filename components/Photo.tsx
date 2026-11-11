import Reveal from "./Reveal";

export default function Photo({
  note,
  ratio = "aspect-[4/5]",
}: {
  note: string;
  ratio?: string;
}) {
  return (
    <Reveal>
      <div
        className={"relative border border-ash bg-plaque " + ratio}
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(184,16,31,0.2) 0 1px, transparent 1px 22px)",
        }}
      >
        <p className="absolute bottom-3 left-3 max-w-[85%] text-[10px] font-bold uppercase tracking-widest text-accent">
          Image placeholder: {note}
        </p>
      </div>
    </Reveal>
  );
}
