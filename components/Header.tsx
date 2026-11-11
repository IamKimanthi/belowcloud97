export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-ash px-6 py-5">
      <a href="/" className="font-black tracking-wide">
        BELOWCLOUD97
      </a>
      <a
        href="/book"
        className="rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_4px_0_0_rgba(0,0,0,0.35)]"
      >
        Book a Fitting
      </a>
    </header>
  );
}
