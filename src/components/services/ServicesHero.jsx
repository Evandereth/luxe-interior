import { useEffect, useState } from "react";
import { ivoryResidence } from "../../imageAssets";

export default function ServicesHero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const line = (d) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "none" : "translateY(26px)",
    transitionDelay: `${d}ms`,
  });
  const t = "transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <section className="px-5 pt-11 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-20 lg:pb-24 lg:pt-20">
      <div>
        <div className={`flex items-center gap-3 text-xs tracking-[0.14em] text-bronze ${t}`} style={line(0)}>
          <span className="h-px w-9 bg-[#b98a52]" />
          OUR SERVICES
        </div>
        <h1 className={`mb-5 mt-5 text-[46px] leading-[1.04] lg:text-[76px] ${t}`} style={line(120)}>
          Comprehensive interior design solutions
        </h1>
        <p className={`max-w-xl text-base leading-[1.75] text-mute lg:text-lg ${t}`} style={line(260)}>
          We provide end-to-end interior design services tailored to the unique needs of each project. Whether creating a
          private residence or a hospitality destination, our approach combines creativity, technical precision and
          meticulous attention to detail.
        </p>
        <a href="#consultation" className={`btn btn-gold mt-9 hidden lg:inline-flex ${t}`} style={line(400)}>
          Book a Consultation
        </a>
      </div>

      <div className="relative -mx-5 mt-8 h-[420px] overflow-hidden lg:mx-0 lg:mt-0 lg:h-[640px] lg:rounded-sm">
        <img
          src={ivoryResidence}
          alt="Warm light across a plaster wall"
          className={`h-full w-full object-cover transition-transform duration-[2400ms] ease-out ${ready ? "scale-100" : "scale-[1.18]"}`}
        />
        <span className="absolute bottom-5 left-5 bg-ivory/90 px-3.5 py-2.5 text-xs tracking-wider text-ink/80">
          The Ivory Residence · Lekki
        </span>
      </div>
    </section>
  );
}