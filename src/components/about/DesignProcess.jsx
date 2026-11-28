import { process } from "../../data/about";
import useInView from "../../hooks/useInView";
import Reveal from "../Reveal";
import Eyebrow from "../shared/Eyebrow";

export default function DesignProcess() {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section className="border-t border-hair bg-white px-5 py-[72px] lg:px-20 lg:py-32">
      <div className="mx-auto max-w-[1280px] lg:grid lg:grid-cols-[420px_1fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h,68px)+40px)] lg:self-start">
          <Eyebrow>Our design process</Eyebrow>
          <h2 className="mb-9 mt-5 font-serif text-[46px] leading-[1.05] lg:text-[60px]">
            A clear path from first call to final reveal.
          </h2>
        </Reveal>

        <div ref={ref} className="relative pl-14">
          <span
            className={`absolute bottom-8 left-[19px] top-2.5 w-px origin-top bg-[#c9a877] transition-transform duration-[2200ms] ease-out ${
              inView ? "scale-y-100" : "scale-y-0"
            }`}
          />
          {process.map((s, i) => (
            <div
              key={s.title}
              className="relative pb-9 last:pb-0 lg:pb-14"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(24px)",
                transition: "opacity .9s ease, transform .9s cubic-bezier(.22,1,.36,1)",
                transitionDelay: `${300 + i * 200}ms`,
              }}
            >
              <b className="absolute -left-14 -top-1 grid h-10 w-10 place-items-center rounded-full border border-[#b98a52] bg-white font-serif text-base font-normal text-bronze">
                {i + 1}
              </b>
              <h4 className="mb-2 font-serif text-[27px] leading-[1.1] lg:text-[36px]">{s.title}</h4>
              <p className="max-w-md text-[15px] leading-[1.65] text-mute lg:text-base">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}