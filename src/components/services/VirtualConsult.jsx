import { virtualFor } from "../../data/servicesPage";
import useInView from "../../hooks/useInView";
import { ArrowRight } from "../Icons";

export default function VirtualConsult() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <section id="virtual" className="scroll-mt-[calc(var(--header-h,68px)+72px)] px-5 pt-16 lg:px-20 lg:pt-28">
      <div
        ref={ref}
        className="relative mx-auto max-w-[1280px] overflow-hidden bg-walnut px-7 py-12 text-[#f3eadb] lg:grid lg:grid-cols-2 lg:gap-24 lg:px-20 lg:py-20"
      >
        {/* soft gold glow */}
        <div
          className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c99a5e]/25 blur-3xl transition-opacity duration-[2000ms] ${
            inView ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="relative">
          <div className="flex items-center gap-3 text-xs tracking-[0.14em] text-[#e2be82]">
            <span className="h-px w-9 bg-[#c99a5e]" />
            REMOTE SERVICE
          </div>
          <h2 className="mb-4 mt-4 font-serif text-4xl leading-[1.08] lg:text-[52px]">Virtual Design Consultation</h2>
          <p className="text-base leading-[1.75] text-[#cdbba2] lg:text-lg">
            Professional design guidance for clients seeking expert advice remotely.
          </p>
        </div>

        <div className="relative">
          <ul className="mb-8 mt-7 lg:mt-0">
            {virtualFor.map((t, i) => (
              <li
                key={t}
                className="flex items-center gap-3.5 border-b border-[#54432f] py-3.5 text-base transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateX(-14px)",
                  transitionDelay: `${300 + i * 110}ms`,
                }}
              >
                <span className="h-[7px] w-[7px] rotate-45 bg-gold" />
                {t}
              </li>
            ))}
          </ul>
          <a href="/#consultation" className="btn btn-gold w-full lg:w-auto">
            Get Started <ArrowRight width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}