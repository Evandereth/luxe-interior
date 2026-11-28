import { useState } from "react";
import { Link } from "react-router-dom";
import { services } from "../data";
import { PlusIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="grid gap-12 px-6 pb-24 pt-16 lg:grid-cols-[420px_1fr] lg:gap-28 lg:px-20 lg:pb-32 lg:pt-24">
      <Reveal>
        <h2 className="text-5xl leading-[1.05] lg:text-[64px]">Services</h2>
        <p className="mb-9 mt-6 max-w-sm text-[17px] leading-relaxed text-mute">
          Some of the many ways we work with you, each led by the same studio and held to the same standard.
        </p>
        <Link to="/services" className="btn btn-dark">All services</Link>
      </Reveal>

      <Reveal delay={150} className="border-t border-[#cdbfa7]">
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={s.title} className="border-b border-[#cdbfa7]">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between py-7 text-left lg:py-8"
              >
                <span
                  className={`font-serif text-3xl tracking-tight transition-all duration-500 lg:text-[46px] ${
                    isOpen ? "translate-x-0 text-ink" : "text-[#8c7d6c] group-hover:translate-x-2 group-hover:text-ink"
                  }`}
                >
                  {s.title}
                </span>
                <span className="text-bronze"><PlusIcon open={isOpen} /></span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    className={`grid gap-6 pb-9 transition-opacity duration-700 md:grid-cols-[1fr_300px] md:items-center md:gap-10 ${
                      isOpen ? "opacity-100 delay-200" : "opacity-0"
                    }`}
                  >
                    <div>
                      <p className="max-w-md text-[17px] leading-relaxed text-mute">{s.text}</p>
                      <ul className="mt-5 grid gap-2.5 text-[15.5px] text-ink/80">
                        {s.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="h-56 overflow-hidden">
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${
                          isOpen ? "scale-100" : "scale-125"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}