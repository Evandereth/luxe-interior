import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { links } from "../data";
import { FULLBLEED_ROUTES } from "../lib/routes";
import { logo, logoLight } from "../imageAssets";
import { MenuIcon, CloseIcon } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const { pathname } = useLocation();
  const overHero = FULLBLEED_ROUTES.includes(pathname) && !scrolled && !open;

  useLayoutEffect(() => {
    const el = headerRef.current;
    const set = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          overHero
            ? "bg-transparent"
            : scrolled || open
            ? "bg-ivory/90 shadow-[0_1px_0_0_var(--color-hair)] backdrop-blur-md"
            : "bg-ivory"
        }`}
      >
        <div className="relative flex items-center justify-between px-5 py-3 lg:px-10 lg:py-4">
          <span className={`hidden text-[13px] tracking-wider transition-colors duration-500 lg:block ${overHero ? "text-white/80" : "text-mute"}`}>
            Lagos · By appointment
          </span>

          <Link to="/" aria-label="Élan Luxe Interiors home" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <img
              src={overHero ? logoLight : logo}
              alt="Élan Luxe Interiors"
              className={`w-auto transition-all duration-500 ${scrolled ? "h-10 lg:h-12" : "h-11 lg:h-[84px]"}`}
            />
          </Link>

          <Link
            to="/#consultation"
            className={`btn hidden !px-7 !py-3.5 lg:inline-flex ${overHero ? "btn-gold" : "btn-dark"}`}
          >
            Book a Consultation
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-500 lg:hidden ${
              overHero ? "border-white/50 text-white" : "border-hair"
            }`}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <nav className="hidden justify-center pb-4 lg:flex" aria-label="Primary">
          <ul className={`flex gap-11 text-[15px] tracking-wide transition-colors duration-500 ${overHero ? "text-white/90" : "text-ink/80"}`}>
            {links.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to} end={l.to === "/"} className="group relative py-1">
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-bronze transition-transform duration-500 group-hover:scale-x-100" />
                </NavLink>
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
            <li key={l.label} className="overflow-hidden border-b border-hair">
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                className="block py-4 font-serif text-4xl transition-all duration-700"
                style={{
                  transform: open ? "none" : "translateY(100%)",
                  opacity: open ? 1 : 0,
                  transitionDelay: open ? `${200 + i * 70}ms` : "0ms",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="px-8 pt-10">
          <Link to="/#consultation" onClick={() => setOpen(false)} className="btn btn-gold w-full">
            Book a Consultation
          </Link>
        </div>
      </div>
    </>
  );
}