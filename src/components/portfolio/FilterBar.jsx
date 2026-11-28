import { categories, projects } from "../../data/projects";

const count = (c) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);

export default function FilterBar({ value, onChange }) {
  return (
    <div className="sticky top-[var(--header-h,68px)] z-30 bg-ivory/90 backdrop-blur-md">
      <div className="no-scrollbar flex gap-2.5 overflow-x-auto px-5 pb-6 pt-1 lg:px-20 lg:pb-8">
        {categories.map((c) => {
          const active = value === c;
          return (
            <button
              key={c}
              onClick={() => onChange(c)}
              aria-pressed={active}
              className={`flex-none whitespace-nowrap rounded-full border px-[18px] py-2.5 text-[13.5px] transition-all duration-500 ${
                active ? "border-ink bg-ink text-[#f3eadb]" : "border-hair text-ink/80 hover:border-bronze"
              }`}
            >
              {c}
              <sup className="ml-1 text-[10px] opacity-70">{String(count(c)).padStart(2, "0")}</sup>
            </button>
          );
        })}
      </div>
    </div>
  );
}