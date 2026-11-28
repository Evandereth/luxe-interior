import useInView from "../../hooks/useInView";
import { TargetIcon, BulbIcon } from "../Icons";

const items = [
  {
    n: "01", title: "Mission", icon: TargetIcon,
    text: "To create refined, functional and timeless interiors that elevate the way people live, work and connect.",
  },
  {
    n: "02", title: "Vision", icon: BulbIcon, dark: true,
    text: "To be a leading luxury interior design studio, known for thoughtful design and exceptional client experiences.",
  },
];

function Card({ n, title, text, icon: Icon, dark }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <article
      ref={ref}
      className={`relative flex min-h-[470px] flex-col justify-end overflow-hidden px-6 py-10 lg:min-h-[680px] lg:px-16 lg:py-16 ${
        dark ? "bg-walnut text-[#f3eadb]" : "bg-linen"
      }`}
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-2 -top-9 select-none font-serif text-[300px] italic leading-none text-[#c99a5e]/15 transition-all duration-[1600ms] lg:text-[420px] ${ease}`}
        style={{ transform: inView ? "none" : "translateY(40px)", opacity: inView ? 1 : 0 }}
      >
        {n}
      </span>

      <span
        className={`absolute left-6 top-10 grid h-[84px] w-[84px] place-items-center rounded-full border transition-all duration-[1200ms] lg:left-16 lg:top-16 lg:h-24 lg:w-24 ${ease} ${
          dark ? "border-[#8e7048] text-[#e2be82]" : "border-[#c9a877] text-bronze"
        }`}
        style={{ transform: inView ? "scale(1)" : "scale(0.4)", opacity: inView ? 1 : 0 }}
      >
        <Icon width={40} height={40} strokeWidth={1} />
      </span>

      <h2
        className="mb-4 font-serif text-[56px] leading-none transition-all duration-1000 lg:text-[84px]"
        style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(24px)", transitionDelay: "200ms" }}
      >
        {title}
      </h2>
      <p
        className={`max-w-md text-[17px] leading-[1.7] transition-all duration-1000 lg:text-xl ${dark ? "text-[#cdbba2]" : "text-mute"}`}
        style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(24px)", transitionDelay: "350ms" }}
      >
        {text}
      </p>
    </article>
  );
}

export default function MissionVision() {
  return (
    <section className="lg:grid lg:grid-cols-2">
      {items.map((it) => <Card key={it.n} {...it} />)}
    </section>
  );
}