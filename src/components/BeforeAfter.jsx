import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useInView from "../hooks/useInView";
import { before, ivoryResidence } from "../imageAssets";
import { DragIcon } from "./Icons";
import Reveal from "./Reveal";

export default function BeforeAfter() {
  const wrap = useRef(null);
  const [ref, inView] = useInView({ threshold: 0.35 });
  const [pos, setPos] = useState(100);
  const [drag, setDrag] = useState(false);

  // Sweep from fully "before" to the middle on first view
  useEffect(() => {
    if (!inView) return;
    const frame = window.requestAnimationFrame(() => setPos(50));
    return () => window.cancelAnimationFrame(frame);
  }, [inView]);

  const move = (x) => {
    const r = wrap.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };

  const ease = drag ? "" : "transition-[left,clip-path] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <section ref={ref} id="journal" className="bg-linen px-3 pb-20 sm:px-6 lg:px-10 lg:pb-28">
      <Reveal className="flex flex-col justify-between gap-6 px-3 pb-10 pt-20 sm:flex-row sm:items-end lg:px-10 lg:pb-12 lg:pt-24">
        <h2 className="text-5xl leading-[1.05] lg:text-[60px]">The transformation</h2>
        <Link to="/portfolio" className="btn btn-outline self-start">See more projects</Link>
      </Reveal>

      <div
        ref={wrap}
        className="relative h-[420px] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-sm md:h-[620px]"
        onPointerDown={(e) => {
          wrap.current.setPointerCapture(e.pointerId);
          setDrag(true);
          move(e.clientX);
        }}
        onPointerMove={(e) => drag && move(e.clientX)}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
      >
        {/* After (base layer) */}
        <img src={ivoryResidence} alt="After renovation" draggable={false} className="absolute inset-0 h-full w-full object-cover" />

        {/* Before (clipped layer) */}
        <img
          src={before}
          alt="Before renovation"
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover ${ease}`}
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />

        <span className="absolute left-4 top-4 z-10 bg-ivory/90 px-4 py-2 text-[13px] tracking-[0.08em] md:left-8 md:top-8">BEFORE</span>
        <span className="absolute right-4 top-4 z-10 bg-ivory/90 px-4 py-2 text-[13px] tracking-[0.08em] md:right-8 md:top-8">AFTER</span>

        {/* Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
          className={`absolute inset-y-0 z-20 w-px bg-ivory shadow-[0_0_20px_rgba(0,0,0,0.25)] outline-none ${ease}`}
          style={{ left: `${pos}%` }}
        >
          <span
            className={`absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-bronze shadow-[0_10px_30px_rgba(60,40,20,0.3)] transition-transform duration-300 ${
              drag ? "scale-110" : "scale-100"
            }`}
          >
            <DragIcon />
          </span>
        </div>
      </div>

      <p className="mt-5 px-3 text-sm text-mute lg:px-10">Drag to compare · Lekki apartment refresh</p>
    </section>
  );
}