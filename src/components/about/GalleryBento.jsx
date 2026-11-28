import { gallery } from "../../data/about";
import useInView from "../../hooks/useInView";
import Reveal from "../Reveal";
import Eyebrow from "../shared/Eyebrow";

// Mobile: 2 columns. Desktop: 4 columns. No empty cells either way.
const spans = [
  "row-span-2 lg:col-span-2",
  "",
  "",
  "col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export default function GalleryBento() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section>
      <Reveal className="px-5 pb-6 lg:px-20 lg:pb-12">
        <Eyebrow>The work</Eyebrow>
        <h2 className="mb-2 mt-5 font-serif text-[44px] leading-[1.06] lg:text-[64px]">Spaces we have shaped.</h2>
      </Reveal>

      <div ref={ref} className="grid auto-rows-[200px] grid-cols-2 gap-[3px] lg:auto-rows-[280px] lg:grid-cols-4">
        {gallery.map((g, i) => (
          <div
            key={g.src}
            className={`group relative overflow-hidden ${spans[i]}`}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(30px)",
              transition: "opacity 1s ease, transform 1s cubic-bezier(.22,1,.36,1)",
              transitionDelay: `${i * 110}ms`,
            }}
          >
            <img
              src={g.src}
              alt={g.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
            />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#140c08]/70 to-transparent px-4 pb-3 pt-10 font-serif text-lg text-[#fbf3e4] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {g.alt}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}