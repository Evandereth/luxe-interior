import { useEffect, useState } from "react";
import useCountUp from "../../hooks/useCountUp";
import Eyebrow from "../shared/Eyebrow";

export default function PortfolioHero({ total }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const n = useCountUp(total, ready, 1400);

  return (
    <section className="px-5 pt-9 lg:px-20 lg:pt-20">
      <Eyebrow>Selected work</Eyebrow>
      <h1 className="mt-5 flex items-start text-[92px] leading-[0.9] tracking-[-0.03em] lg:text-[200px]" aria-label="Portfolio">
        <span aria-hidden className="flex overflow-hidden pb-[0.1em]">
          {"Portfolio".split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: ready ? "none" : "translateY(110%)", transitionDelay: `${i * 55}ms` }}
            >
              {ch}
            </span>
          ))}
        </span>
        <sup className="ml-2 mt-3 font-sans text-sm font-light tracking-wider text-bronze lg:mt-8 lg:text-xl">
          ({String(n).padStart(2, "0")})
        </sup>
      </h1>
      <p
        className="mb-7 mt-5 max-w-[330px] text-base leading-[1.7] text-mute transition-all duration-1000 lg:mb-10 lg:max-w-md lg:text-lg"
        style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(14px)", transitionDelay: "700ms" }}
      >
        Spaces designed with intention, from private kitchens to hospitality destinations.
      </p>
    </section>
  );
}