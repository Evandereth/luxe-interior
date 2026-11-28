import { useEffect, useState } from "react";
import { clients } from "../../data/about";
import Eyebrow from "../shared/Eyebrow";
import Reveal from "../Reveal";

export default function ClientsTestimonial() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % clients.length), 6500);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <section
      className="bg-linen px-5 py-[72px] text-center lg:px-20 lg:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Reveal className="mx-auto max-w-4xl">
        <Eyebrow center>Our clients</Eyebrow>
        <div className="mt-8 h-[50px] bg-gold bg-clip-text font-serif text-[110px] leading-[0.6] text-transparent">“</div>
        <h2 className="mb-8 mt-3 font-serif text-[40px] leading-[1.08] lg:text-[56px]">
          Here’s what our satisfied clients are saying
        </h2>

        {/* All quotes share one grid cell so the box is always as tall as the longest */}
        <div className="grid">
          {clients.map((c, n) => (
            <figure
              key={c.by}
              className="transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] [grid-area:1/1]"
              style={{
                opacity: n === i ? 1 : 0,
                transform: n === i ? "none" : "translateY(14px)",
                pointerEvents: n === i ? "auto" : "none",
              }}
              aria-hidden={n !== i}
            >
              <blockquote className="font-serif text-[27px] leading-[1.32] lg:text-[38px]">{c.quote}</blockquote>
              <figcaption className="mt-6 text-sm text-mute lg:text-base">{c.by}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {clients.map((c, n) => (
            <button
              key={c.by}
              onClick={() => setI(n)}
              aria-label={`Show testimonial ${n + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${n === i ? "w-7 bg-bronze" : "w-2 bg-[#cdbfa7]"}`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}