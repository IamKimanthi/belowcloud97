"use client";

import { useState } from "react";

const links = [
  { label: "Bespoke", href: "/bespoke" },
  { label: "Upcycled", href: "/upcycled" },
  { label: "Custom projects", href: "/custom-projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ash bg-coal/95 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-5">
        <a href="/" className="font-black tracking-wide">
          BELOWCLOUD97
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-widest text-stone hover:text-chalk"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="/book"
            className="hidden rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_4px_0_0_rgba(0,0,0,0.35)] sm:inline-block"
          >
            Book a Fitting
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={
                "h-0.5 w-6 bg-chalk transition-transform " +
                (open ? "translate-y-2 rotate-45" : "")
              }
            />
            <span
              className={
                "h-0.5 w-6 bg-chalk transition-opacity " +
                (open ? "opacity-0" : "")
              }
            />
            <span
              className={
                "h-0.5 w-6 bg-chalk transition-transform " +
                (open ? "-translate-y-2 -rotate-45" : "")
              }
            />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ash bg-coal px-6 pb-8 lg:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block border-b border-ash py-4 text-2xl font-black"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/book"
            className="mt-8 block rounded-full bg-accent px-5 py-4 text-center text-xs font-bold uppercase tracking-widest text-white"
          >
            Book a Fitting
          </a>
        </nav>
      )}
    </header>
  );
}
