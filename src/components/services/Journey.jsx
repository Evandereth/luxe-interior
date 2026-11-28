import { journey } from "../../data/servicesPage";
import useInView from "../../hooks/useInView";
import Reveal from "../Reveal";

export default function Journey() {
  const [ref, inView] = useInView({ threshold: 0.25 });

  return (
    <section className="px-5 py-16 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.14em] text-bronze">
            <span className="h-px w-9 bg-[#b98a52]" />
            OUR PROCESS
          </div>
          <h2 className="mb-4 font-serif text-4xl leading-[1.1] lg:text-[56px]">From vision to completion</h2>
          <p className="max-w-2xl text-base leading-[1.75] text-mute lg:text-lg">
            Every project is approached with creativity, precision and attention to detail. Our structured process ensures
            a smooth and exceptional design experience.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-10 pl-11 lg:mt-20 lg:grid lg:grid-cols-3 lg:gap-12 lg:pl-0">
          {/* vertical line (mobile) */}
          <span
            className={`absolute bottom-5 left-[11px] top-1.5 w-px origin-top bg-[#c9a877] transition-transform duration-[1800ms] ease-out lg:hidden ${
              inView ? "scale-y-100" : "scale-y-0"
            }`}
          />
          {/* horizontal line (desktop) */}
          <span
            className={`absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-[#c9a877] transition-transform duration-[1800ms] ease-out lg:block ${
              inView ? "scale-x-100" : "scale-x-0"
            }`}
          />

          {journey.map((s, i) => (
            <div
              key={s.title}
              className="relative pb-10 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] last:pb-0 lg:pb-0 lg:pt-14"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(22px)",
                transitionDelay: `${300 + i * 250}ms`,
              }}
            >
              <span className="absolute -left-11 top-0.5 grid h-[23px] w-[23px] place-items-center rounded-full border border-[#b98a52] bg-ivory lg:left-0 lg:top-0">
                <span
                  className="h-[11px] w-[11px] rounded-full bg-gold transition-transform duration-700"
                  style={{ transform: inView ? "scale(1)" : "scale(0)", transitionDelay: `${450 + i * 250}ms` }}
                />
              </span>
              <small className="mb-2 block text-xs tracking-[0.12em] text-bronze">STEP {String(i + 1).padStart(2, "0")}</small>
              <h4 className="mb-2.5 font-serif text-[28px] leading-[1.1]">{s.title}</h4>
              <p className="text-[15.5px] leading-[1.7] text-mute">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}