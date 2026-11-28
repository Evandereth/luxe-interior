import { why } from "../../data/about";
import useInView from "../../hooks/useInView";
import Reveal from "../Reveal";
import Eyebrow from "../shared/Eyebrow";

export default function WhyChoose() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section className="bg-walnut px-5 py-[72px] text-[#f3eadb] lg:px-20 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="lg:max-w-2xl">
          <Eyebrow light>The Élan experience</Eyebrow>
          <h2 className="mb-3 mt-5 font-serif text-[46px] leading-[1.05] lg:text-[64px]">Why choose Élan Luxe Interiors</h2>
          <p className="mb-9 text-base leading-[1.7] text-[#cdbba2] lg:mb-16 lg:text-lg">
            Four reasons clients return and recommend us.
          </p>
        </Reveal>

        <div ref={ref} className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {why.map((t, i) => (
            <div
              key={t}
              className="group border border-[#5a4733] bg-white/[0.03] px-[18px] pb-6 pt-[22px] transition-all duration-700 hover:-translate-y-1.5 hover:border-[#c99a5e] hover:bg-white/[0.06] lg:p-8"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? undefined : "translateY(24px)",
                transitionDelay: `${i * 120}ms`,
              }}
            >
              <span className="mb-12 grid h-[34px] w-[34px] place-items-center rounded-full bg-gold font-serif text-sm text-[#2e2118] transition-transform duration-700 group-hover:scale-125 lg:mb-20">
                {i + 1}
              </span>
              <h4 className="font-serif text-[23px] leading-[1.1] text-[#f3eadb] lg:text-[28px]">{t}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}