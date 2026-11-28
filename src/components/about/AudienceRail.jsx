import { useRef, useState } from "react";
import { audiences } from "../../data/about";
import { ArrowLeft, ArrowRight } from "../Icons";
import Reveal from "../Reveal";
import Eyebrow from "../shared/Eyebrow";

export default function AudienceRail() {
  const rail = useRef(null);
  const [p, setP] = useState(0);

  const onScroll = () => {
    const el = rail.current;
    setP(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  const by = (d) => {
    const el = rail.current;
    el.scrollBy({ left: d * (el.firstElementChild.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <section className="pb-[72px] lg:pb-32">
      <Reveal className="flex items-end justify-between px-5 lg:px-20">
        <div>
          <Eyebrow>Who we design for</Eyebrow>
          <h2 className="mb-2 mt-5 font-serif text-[44px] leading-[1.06] lg:text-[64px]">Every space, one standard.</h2>
        </div>
        <div className="hidden gap-3 lg:flex">
          {[{ I: ArrowLeft, d: -1, l: "Previous" }, { I: ArrowRight, d: 1, l: "Next" }].map(({ I, d, l }) => (
            <button
              key={l}
              onClick={() => by(d)}
              aria-label={l}
              className="grid h-14 w-14 place-items-center rounded-full border border-hair transition-all duration-500 hover:bg-ink hover:text-ivory"
            >
              <I />
            </button>
          ))}
        </div>
      </Reveal>

      <div
        ref={rail}
        onScroll={onScroll}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pl-5 lg:mt-12 lg:pl-20"
      >
        {audiences.map(({ title, text, image, icon: Icon }, i) => (
          <article
            key={title}
            className="group relative flex h-[430px] w-[282px] flex-none snap-start flex-col justify-end overflow-hidden p-6 text-[#fbf3e4] lg:h-[580px] lg:w-[400px] lg:p-8"
          >
            <img
              src={image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-b from-[#140c08]/5 via-transparent to-[#140c08]/85" />
            <span className="absolute left-5 top-5 grid h-[50px] w-[50px] place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur-md transition-colors duration-500 group-hover:bg-gold group-hover:text-[#2e2118]">
              <Icon width={24} height={24} />
            </span>
            <div className="relative">
              <small className="text-xs tracking-[0.12em] text-[#ebd7b2]">
                {String(i + 1).padStart(2, "0")} / {String(audiences.length).padStart(2, "0")}
              </small>
              <h3 className="mb-2.5 mt-2 font-serif text-[32px] leading-[1.05] lg:text-[40px]">{title}</h3>
              <p className="text-sm leading-relaxed text-[#e6d6be]">{text}</p>
            </div>
          </article>
        ))}
        <div className="w-5 flex-none lg:w-20" aria-hidden />
      </div>

      <div className="relative mx-5 mt-6 h-0.5 bg-hair lg:mx-20">
        <span
          className="absolute left-0 top-0 h-0.5 bg-gold transition-[width] duration-200"
          style={{ width: `${20 + p * 80}%` }}
        />
      </div>
    </section>
  );
}