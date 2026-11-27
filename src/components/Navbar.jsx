import { useEffect, useState } from "react";
import { links } from "../data";
import { logo } from "../imageAssets";
import { MenuIcon, CloseIcon } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? "bg-ivory/90 shadow-[0_1px_0_0_var(--color-hair)] backdrop-blur-md" : "bg-ivory"
        }`}
      >
        <div className="relative flex items-center justify-between px-5 py-3 lg:px-10 lg:py-4">
          <span className="hidden text-[13px] tracking-wider text-mute lg:block">Lagos · By appointment</span>

          <a href="#top" aria-label="Élan Luxe Interiors home" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <img
              src={logo}
              alt="Élan Luxe Interiors"
              className={`w-auto transition-all duration-500 ${scrolled ? "h-10 lg:h-12" : "h-11 lg:h-[84px]"}`}
            />
          </a>

          <a href="#consultation" className="btn btn-dark hidden !px-7 !py-3.5 lg:inline-flex">
            Book a Consultation
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <nav className="hidden justify-center pb-4 lg:flex" aria-label="Primary">
          <ul className="flex gap-11 text-[15px] tracking-wide text-ink/80">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="group relative py-1">
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-bronze transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-ivory pt-24 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="flex flex-col gap-2 px-8">
          {links.map((l, i) => (
            <li
              key={l.label}
              className="overflow-hidden border-b border-hair"
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-4 font-serif text-4xl transition-all duration-700"
                style={{
                  transform: open ? "none" : "translateY(100%)",
                  opacity: open ? 1 : 0,
                  transitionDelay: open ? `${200 + i * 70}ms` : "0ms",
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-8 pt-10">
          <a href="#consultation" onClick={() => setOpen(false)} className="btn btn-gold w-full">
            Book a Consultation
          </a>
        </div>
      </div>
    </>
  );
}