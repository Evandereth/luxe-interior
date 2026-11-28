import { values } from "../../data/about";
import useInView from "../../hooks/useInView";
import Eyebrow from "../shared/Eyebrow";
import Reveal from "../Reveal";

export default function Values() {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section className="bg-linen px-5 py-[72px] lg:px-20 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <Eyebrow>Our values</Eyebrow>
          <h2 className="mb-9 mt-5 font-serif text-[46px] leading-[1.05] lg:mb-16 lg:text-[64px]">What guides every decision.</h2>
        </Reveal>

        <div ref={ref} className="grid grid-cols-2 border-t border-[#cdbfa7] lg:grid-cols-3">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="group border-b border-[#cdbfa7] py-6 pr-4 transition-colors duration-500 even:border-l even:pl-[18px] even:pr-0 hover:bg-white/40 lg:p-10 lg:even:border-l-0 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-10"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: "opacity .9s ease, transform .9s cubic-bezier(.22,1,.36,1), background-color .5s",
                transitionDelay: `${i * 90}ms`,
              }}
            >
              <i className="mb-3 block font-serif text-lg italic text-bronze">{String(i + 1).padStart(2, "0")}</i>
              <h4 className="mb-2 font-serif text-[25px] leading-[1.08] lg:text-[34px]">{v.title}</h4>
              <p className="text-[13.5px] leading-relaxed text-mute lg:text-base">{v.text}</p>
              <span className="mt-5 block h-px w-0 bg-gold transition-all duration-700 group-hover:w-14" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}