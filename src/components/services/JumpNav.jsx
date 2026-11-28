import { useEffect, useRef } from "react";
import { jumpLinks } from "../../data/servicesPage";
import useScrollSpy from "../../hooks/useScrollSpy";

const ids = jumpLinks.map((l) => l.id); // stable reference

export default function JumpNav() {
  const active = useScrollSpy(ids, 190);
  const rail = useRef(null);

  // Keep the active chip centred in the horizontal rail
  useEffect(() => {
    rail.current
      ?.querySelector(`[data-id="${active}"]`)
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="sticky top-[var(--header-h,68px)] z-30 border-y border-hair bg-white/90 backdrop-blur-md">
      <div ref={rail} className="flex gap-2.5 overflow-x-auto px-5 py-4 [scrollbar-width:none] lg:justify-center lg:px-20 [&::-webkit-scrollbar]:hidden">
        {jumpLinks.map((l) => (
          <button
            key={l.id}
            data-id={l.id}
            onClick={() => go(l.id)}
            className={`flex-none whitespace-nowrap rounded-full border px-[18px] py-2.5 text-[13.5px] transition-all duration-500 ${
              active === l.id ? "border-ink bg-ink text-[#f3eadb]" : "border-hair text-ink/80 hover:border-bronze"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}