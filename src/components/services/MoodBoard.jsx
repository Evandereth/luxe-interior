import useInView from "../../hooks/useInView";
import { amberPenthouse, ivoryResidence, sandHouse } from "../../imageAssets";

const tiles = [
  { src: sandHouse, cls: "row-span-2" },
  { src: ivoryResidence },
  { src: amberPenthouse },
  { brass: true },
  { color: "#a9a98a" },
];

export default function MoodBoard() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <div ref={ref} className="grid h-[260px] grid-cols-[1.1fr_1fr_1fr] grid-rows-2 gap-2 lg:h-[540px] lg:gap-3">
      {tiles.map((t, i) => (
        <div
          key={i}
          className={`transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_40px_-18px_rgba(90,60,30,0.45)] ${t.cls ?? ""} ${
            t.brass ? "m-3 rounded-full lg:m-8" : ""
          }`}
          style={{
            background: t.brass
              ? "conic-gradient(from 20deg,#b58a55,#efd9a5,#a87b47,#e8cd97,#b58a55)"
              : t.color || `url(${t.src}) center/cover`,
            boxShadow: "0 8px 18px rgba(90,60,30,.15)",
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(30px) scale(.94)",
            transitionDelay: `${i * 130}ms`,
          }}
        />
      ))}
    </div>
  );
}