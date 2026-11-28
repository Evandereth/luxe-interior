import useInView from "../../hooks/useInView";
import { ArrowRight } from "../Icons";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/* Small label with a trailing hairline */
export function Label({ children }) {
  return (
    <div className="mb-4 mt-9 flex items-center gap-3 text-xs tracking-[0.12em] text-bronze">
      {String(children).toUpperCase()}
      <span className="h-px flex-1 bg-hair" />
    </div>
  );
}

/* Image that unveils with a clip-path wipe and a slow settle */
export function ImageReveal({ src, alt, className = "h-[320px] lg:h-[560px]" }) {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-sm bg-linen transition-[clip-path] duration-[1400ms] ${ease} ${className}`}
      style={{ clipPath: inView ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-[2200ms] ease-out ${inView ? "scale-100" : "scale-125"}`}
      />
    </div>
  );
}

/* Pill tags, staggered in */
export function Chips({ items }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <div ref={ref} className="flex flex-wrap gap-2.5">
      {items.map((t, i) => (
        <span
          key={t}
          className={`rounded-full border border-[#d5c6ac] bg-white/70 px-4 py-2.5 text-sm text-ink/80 transition-all duration-700 ${ease} hover:border-bronze hover:bg-white`}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(14px) scale(.96)",
            transitionDelay: `${i * 70}ms`,
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/* Rows with a round icon */
export function IconRows({ items }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <ul ref={ref}>
      {items.map(({ icon: Icon, text }, i) => (
        <li
          key={text}
          className={`group flex items-center gap-4 border-b border-[#dccfb8] py-4 text-base transition-all duration-700 ${ease}`}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateX(-16px)",
            transitionDelay: `${i * 90}ms`,
          }}
        >
          <span className="grid h-11 w-11 flex-none place-items-center rounded-full border border-[#d5c6ac] bg-white text-bronze transition-colors duration-500 group-hover:bg-bronze group-hover:text-white">
            <Icon width={20} height={20} />
          </span>
          {text}
        </li>
      ))}
    </ul>
  );
}

/* Two-column cards with a diamond marker */
export function CardGrid({ items }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <div ref={ref} className="grid grid-cols-2 gap-2.5">
      {items.map((t, i) => (
        <div
          key={t}
          className={`flex items-start gap-2.5 border border-hair bg-white p-4 text-[14.5px] leading-snug transition-all duration-700 ${ease} hover:-translate-y-0.5 hover:shadow-[0_18px_30px_-18px_rgba(90,60,30,0.35)]`}
          style={{ opacity: inView ? 1 : 0, transform: inView ? undefined : "translateY(18px)", transitionDelay: `${i * 80}ms` }}
        >
          <span className="mt-1.5 h-1.5 w-1.5 flex-none rotate-45 bg-gold" />
          {t}
        </div>
      ))}
    </div>
  );
}

/* Numbered (roman) checklist */
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];
export function Checklist({ items }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <ul ref={ref}>
      {items.map((t, i) => (
        <li
          key={t}
          className={`group flex items-center gap-4 border-b border-hair py-4 text-base transition-all duration-700 ${ease}`}
          style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(12px)", transitionDelay: `${i * 80}ms` }}
        >
          <span className="w-7 font-serif text-lg italic text-bronze">{ROMAN[i]}</span>
          <span className="transition-transform duration-500 group-hover:translate-x-1.5">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* "Best for" callout */
export function BestFor({ children }) {
  return (
    <div className="mt-9 border-l-2 border-[#c99a5e] bg-linen p-6">
      <span className="mb-2 block text-xs tracking-[0.12em] text-bronze">BEST FOR</span>
      <p className="font-serif text-[21px] leading-snug">{children}</p>
    </div>
  );
}

export function TextLink({ children, href = "#" }) {
  return (
    <a href={href} className="group mt-7 inline-flex items-center gap-2.5 border-b border-[#c9a877] pb-1 text-sm tracking-wider text-bronze">
      {children}
      <ArrowRight width={16} height={16} className="transition-transform duration-500 group-hover:translate-x-1.5" />
    </a>
  );
}