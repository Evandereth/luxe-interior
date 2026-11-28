import { stats } from "../../data/servicesPage";
import useInView from "../../hooks/useInView";
import useCountUp from "../../hooks/useCountUp";
import Reveal from "../Reveal";

function Stat({ value, suffix, label, run }) {
  const n = useCountUp(value, run);
  return (
    <div>
      <b className="block font-serif text-[38px] font-normal leading-none lg:text-6xl">
        {n}
        {suffix}
      </b>
      <span className="mt-1.5 block text-[12.5px] text-mute lg:text-sm">{label}</span>
    </div>
  );
}

export default function WhyUs() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <section className="px-5 py-16 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] lg:grid lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.14em] text-bronze">
            <span className="h-px w-9 bg-[#b98a52]" />
            WHY ÉLAN LUXE
          </div>
          <h2 className="font-serif text-4xl leading-[1.1] lg:text-[56px]">We provide more than just quality services.</h2>
        </Reveal>
        <Reveal delay={150} className="mt-4 lg:mt-12">
          <p className="text-base leading-[1.75] text-mute lg:text-lg">
            Every service is led by one studio and held to the same standard, from the first sketch to the final styling.
          </p>
          <div ref={ref} className="mt-9 grid grid-cols-3 border-t border-hair pt-7">
            {stats.map((s) => (
              <Stat key={s.label} {...s} run={inView} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}