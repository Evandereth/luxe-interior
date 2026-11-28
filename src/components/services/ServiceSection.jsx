import useInView from "../../hooks/useInView";
import Reveal from "../Reveal";

export default function ServiceSection({ id, index, title, description, media, children, tone = "ivory", flip = false }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const n = String(index).padStart(2, "0");

  const textCol = flip ? "lg:col-start-2" : "lg:col-start-1";
  const mediaCol = flip ? "lg:col-start-1" : "lg:col-start-2";

  return (
    <section
      id={id}
      className={`scroll-mt-[calc(var(--header-h,68px)+72px)] px-5 py-16 lg:px-20 lg:py-28 ${tone === "linen" ? "bg-linen" : "bg-ivory"}`}
    >
      <div className="mx-auto grid max-w-[1280px] gap-x-24 gap-y-9 lg:grid-cols-2">
        {/* Heading */}
        <div ref={ref} className={`${textCol} lg:row-start-1`}>
          <div className="mb-5 flex items-center gap-4 font-serif text-[22px] italic text-bronze">
            {n}
            <span
              className={`h-px flex-1 origin-left bg-linear-to-r from-[#c9a877] to-transparent transition-transform duration-[1400ms] ease-out ${
                inView ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>
          <Reveal as="h2" className="mb-4 font-serif text-4xl leading-[1.08] lg:text-[52px]">{title}</Reveal>
          <Reveal delay={120} as="p" className="text-base leading-relaxed text-mute lg:max-w-md lg:text-[17px]">{description}</Reveal>
        </div>

        {/* Media */}
        <div className={`${mediaCol} lg:row-span-2 lg:row-start-1`}>{media}</div>

        {/* Details */}
        <div className={`${textCol} lg:row-start-2 lg:-mt-6`}>{children}</div>
      </div>
    </section>
  );
}