import { testimonials } from "../data";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section className="px-6 pb-24 lg:px-20 lg:pb-32 my-10 border-b border-bronze">
       <Reveal>
          <h2 className="mb-10 text-3xl leading-[1.05] lg:mb-20 lg:text-[60px]">Our Clients say...</h2>
        </Reveal>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {testimonials.map((t, i) => (
          <Reveal key={t.by} delay={i * 150}>
            <figure className="h-full border border-hair bg-white p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(90,60,30,0.3)] lg:p-12">
              <span className="mb-5 block h-0.5 w-12 bg-gold" />
              <blockquote className="font-serif text-2xl leading-[1.35] lg:text-[30px]">{t.quote}</blockquote>
              <figcaption className="mt-6 text-[14.5px] text-mute">{t.by}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* Replace these with real client logos (SVG or PNG) */}
      {/* <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Reveal key={i} delay={i * 80} y={16}>
            <div className="grid h-20 place-items-center border border-dashed border-[#c9b89c] text-[13px] tracking-wider text-[#9a8a76]">
              CLIENT LOGO
            </div>
          </Reveal>
        ))}
      </div> */}
    </section>
  );
}