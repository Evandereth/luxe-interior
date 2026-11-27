import { steps } from "../data";
import useInView from "../hooks/useInView";
import Reveal from "./Reveal";

export default function Process() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section id="process" className="px-6 py-24 lg:px-20 lg:py-32">
      <Reveal>
        <h2 className="mb-16 text-5xl leading-[1.05] lg:mb-20 lg:text-[60px]">How we work</h2>
      </Reveal>

      <div ref={ref} className="relative grid gap-12 md:grid-cols-4 md:gap-0">
        {/* Horizontal line (desktop) */}
        <span
          className={`absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-bronze/60 transition-transform duration-[1800ms] ease-out md:block ${
            inView ? "scale-x-100" : "scale-x-0"
          }`}
        />
        {/* Vertical line (mobile) */}
        <span
          className={`absolute bottom-0 left-[11px] top-0 w-px origin-top bg-bronze/60 transition-transform duration-[1800ms] ease-out md:hidden ${
            inView ? "scale-y-100" : "scale-y-0"
          }`}
        />

        {steps.map((s, i) => (
          <div
            key={s.title}
            className="relative pl-12 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:pl-0 md:pr-10"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(24px)",
              transitionDelay: `${300 + i * 250}ms`,
            }}
          >
            <span className="absolute left-0 top-0 grid h-[23px] w-[23px] place-items-center rounded-full border border-[#b98a52] bg-ivory md:static md:mb-8">
              <span
                className="h-[11px] w-[11px] rounded-full bg-gold transition-transform duration-700"
                style={{ transform: inView ? "scale(1)" : "scale(0)", transitionDelay: `${400 + i * 250}ms` }}
              />
            </span>
            <small className="mb-2 block text-[13px] tracking-[0.08em] text-bronze">{s.when.toUpperCase()}</small>
            <h4 className="mb-3 text-[30px]">{s.title}</h4>
            <p className="text-[15.5px] leading-relaxed text-mute">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}