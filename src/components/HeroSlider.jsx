import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./Icons";

const DURATION = 6500;

export default function HeroSlider() {
  const total = projects.length;
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const touchX = useRef(null);

  const go = useCallback((n) => setIndex(((n % total) + total) % total), [total]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Autoplay: restarts whenever the index changes (so clicks reset the timer)
  useEffect(() => {
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, go]);

  const p = projects[index];

  return (
    <section id="work" className="px-3 sm:px-6 lg:px-10">
      <div
        className="relative h-[78svh] min-h-[540px] overflow-hidden rounded-sm bg-walnut lg:h-[760px]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {/* Slides */}
        {projects.map((item, i) => (
          <img
            key={item.id}
            src={item.image}
            alt={`${item.title}, ${item.meta}`}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms,8000ms] ease-out ${
              i === index ? "z-10 opacity-100" : "z-0 opacity-0"
            } ${ready && i === index ? "scale-110" : "scale-100"}`}
          />
        ))}
        <div className="absolute inset-0 z-20 bg-linear-to-t from-black/40 via-transparent to-black/10" />

        {/* Arrows */}
        <div className="absolute right-4 top-4 z-30 flex gap-3 sm:right-8 sm:top-8 lg:right-12 lg:top-12">
          {[
            { Icon: ArrowLeft, label: "Previous project", d: -1 },
            { Icon: ArrowRight, label: "Next project", d: 1 },
          ].map(({ Icon, label, d }) => (
            <button
              key={label}
              onClick={() => go(index + d)}
              aria-label={label}
              className="grid h-12 w-12 place-items-center rounded-full border border-white/70 bg-black/20 text-white backdrop-blur-sm transition-all duration-500 hover:bg-white hover:text-ink lg:h-14 lg:w-14"
            >
              <Icon />
            </button>
          ))}
        </div>

        {/* Caption card (re-animates on every slide) */}
        <div
          key={p.id}
          className="animate-fade-up absolute inset-x-4 bottom-5 z-30 bg-ivory/90 p-6 backdrop-blur-md sm:inset-x-auto sm:bottom-8 sm:left-8 sm:w-[440px] lg:bottom-12 lg:left-12 lg:p-9"
        >
          <span className="text-[13px] tracking-[0.08em] text-bronze">
            RECENT PROJECT · {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="mb-2 mt-2 text-4xl leading-[1.05] lg:text-[44px]">{p.title}</h2>
          <p className="mb-1 text-[15px] text-mute">{p.meta}</p>
          <p className="mb-5 text-[15px] leading-relaxed text-mute">{p.text}</p>
          <Link to="/portfolio" className="group inline-flex items-center gap-2 border-b border-bronze/60 pb-1 text-sm tracking-wider text-bronze">
            View project
            <ArrowUpRight width={16} height={16} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Counter + thumbnails (desktop) */}
        <div className="absolute bottom-12 right-12 z-30 hidden flex-col items-end gap-4 lg:flex">
          <span className="font-serif text-[22px] tracking-widest text-white">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="flex items-end gap-3">
            {projects.map((item, i) => (
              <button
                key={item.id}
                onClick={() => go(i)}
                aria-label={`Show ${item.title}`}
                className={`overflow-hidden border-2 transition-all duration-500 ${
                  i === index ? "h-[100px] w-[150px] border-[#f3d9a1]" : "h-[76px] w-[112px] border-white/40 opacity-80 hover:opacity-100"
                }`}
              >
                <img src={item.image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div
          key={index}
          className="animate-progress absolute bottom-0 left-0 z-30 h-[3px] w-full origin-left bg-gold"
          style={{ animationDuration: `${DURATION}ms` }}
        />
      </div>
    </section>
  );
}