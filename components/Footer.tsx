const links = [
  { label: "Bespoke", href: "/bespoke" },
  { label: "Upcycled", href: "/upcycled" },
  { label: "Custom projects", href: "/custom-projects" },
  { label: "About", href: "/about" },
  { label: "Book a fitting", href: "/book" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ash px-6 py-16">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-xl font-black">BELOWCLOUD97</p>
          <p className="mt-4 text-[11px] font-bold uppercase leading-loose tracking-widest text-stone">
            Handcrafted.
            <br />
            Sustainable.
            <br />
            Gender-neutral.
            <br />
            Made in Kenya.
          </p>
          <p className="mt-6 max-w-xs text-xs text-stone">
            A showcase, not a shop. Every enquiry here leads to a real
            conversation, not a cart.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-stone hover:text-chalk">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-12 border-t border-ash pt-6 text-xs text-stone">
        Concept site, not for production use. Nairobi, Kenya.
      </p>
    </footer>
  );
}
