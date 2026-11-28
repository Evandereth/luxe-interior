import useInView from "../../hooks/useInView";
import { UpRightIcon } from "./Icon";

// Fixed class strings so Tailwind can see them
const sizes = {
  f: "col-span-2 h-[560px] lg:col-span-6 lg:h-[760px]", // featured, full width
  h: "col-span-1 h-[320px] lg:col-span-3 lg:h-[560px]", // half
  w: "col-span-2 h-[360px] lg:col-span-6 lg:h-[640px]", // wide
};

export default function ProjectCard({ project, index, kind }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  const big = kind !== "h";

  return (
    <a
      ref={ref}
      href="#" /* later: `/portfolio/${project.slug}` */
      onClick={(e) => e.preventDefault()}
      className={`group relative flex flex-col justify-end overflow-hidden p-[18px] text-[#fbf3e4] ${sizes[kind]} ${big ? "!p-5 lg:!p-12" : "lg:!p-8"}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(36px)",
        transition: "opacity 1s ease, transform 1.1s cubic-bezier(.22,1,.36,1)",
        transitionDelay: `${(index % 2) * 120}ms`,
      }}
    >
      {/* Image always fills the frame */}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#140c08]/20 via-transparent to-[#140c08]/85" />

      {/* Index */}
      <span className="absolute left-[18px] top-5 flex items-center gap-2.5 text-xs tracking-[0.14em] text-[#f3e3c2] lg:left-8 lg:top-8">
        {String(index + 1).padStart(2, "0")}
        <span className="h-px w-[26px] bg-[#f3e3c2] transition-all duration-700 group-hover:w-12" />
      </span>

      {/* Arrow */}
      <span className="absolute right-4 top-4 grid h-[42px] w-[42px] place-items-center rounded-full border border-white/65 bg-white/15 backdrop-blur-md transition-all duration-500 group-hover:border-transparent group-hover:bg-gold group-hover:text-[#2e2118] lg:right-8 lg:top-8 lg:h-14 lg:w-14">
        <UpRightIcon />
      </span>

      {/* Text */}
      <div className="relative transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
        <div className="mb-2 text-[11px] tracking-[0.12em] text-[#ebd7b2] lg:text-xs">{project.tag.toUpperCase()}</div>
        <h3
          className={`font-serif leading-[1.04] ${
            big ? "text-[50px] leading-none lg:text-[88px]" : "text-[26px] lg:text-[46px]"
          }`}
        >
          {project.title}
        </h3>
        {big && project.note && (
          <p className="mt-2 text-[13px] text-[#e6d6be] lg:mt-3 lg:text-lg">{project.note}</p>
        )}
      </div>
    </a>
  );
}