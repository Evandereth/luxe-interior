import Reveal from "../Reveal";
import WordReveal from "../shared/WordReveal";

export default function AboutIntro() {
  return (
    <section className="px-5 pb-14 pt-16 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-[1280px] lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-24">
        <p className="font-serif text-[29px] leading-[1.28] tracking-tight lg:text-[52px]">
          <WordReveal
            text="We design interiors that are refined, practical and uniquely tailored to the people who use them."
            step={40}
          />
        </p>
        <Reveal delay={200}>
          <p className="mt-6 text-base leading-[1.75] text-mute lg:mt-0 lg:text-lg">
            From private homes to hospitality destinations, every project begins with listening and ends with a space that
            feels unmistakably yours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}