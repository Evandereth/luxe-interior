import Reveal from "../Reveal";
import Eyebrow from "../shared/Eyebrow";
import WordReveal from "../shared/WordReveal";

const pillars = ["Creativity", "Functionality", "Attention to detail"];

export default function Approach() {
  return (
    <section className="px-5 pb-16 pt-[72px] lg:px-20 lg:py-32">
      <div className="mx-auto max-w-[1280px] lg:grid lg:grid-cols-2 lg:gap-24">
        <div>
          <Eyebrow>Our approach</Eyebrow>
          <h2 className="mb-6 mt-5 font-serif text-[50px] leading-[1.04] lg:text-[72px]">
            <WordReveal text="Spaces that feel as good as they look." />
          </h2>
          <Reveal delay={150}>
            <p className="text-[16.5px] leading-[1.75] text-mute lg:text-lg">
              We believe exceptional interiors go beyond aesthetics. They should support the way people live, work and
              connect while creating memorable experiences. Our approach combines creativity, functionality and attention
              to detail to deliver interiors that are refined, practical and uniquely tailored to every client.
            </p>
          </Reveal>
        </div>

        <ul className="mt-9 border-t border-hair lg:mt-4">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p} delay={i * 120} y={16}>
              <div className="group flex items-baseline gap-5 border-b border-hair py-5 font-serif text-[28px] transition-colors duration-500 hover:text-bronze lg:py-8 lg:text-[44px]">
                <b className="w-7 font-sans text-xs font-light tracking-[0.1em] text-bronze">{String(i + 1).padStart(2, "0")}</b>
                <span className="transition-transform duration-500 group-hover:translate-x-2">{p}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}