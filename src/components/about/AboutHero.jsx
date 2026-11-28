import { useEffect, useState } from "react";
import useParallax from "../../hooks/useParallax";
import Eyebrow from "../shared/Eyebrow";
import WordReveal from "../shared/WordReveal";
import { ivoryResidence } from "../../imageAssets";

export default function AboutHero() {
  const [ready, setReady] = useState(false);
  const imgRef = useParallax(0.1);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-walnut text-[#fbf3e4]">
      <img
        ref={imgRef}
        src={ivoryResidence}
        alt=""
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#140c08]/25 via-[#140c08]/10 to-[#140c08]/80" />

      <div className="absolute inset-x-5 bottom-24 lg:inset-x-20 lg:bottom-28">
        <div
          className="transition-all duration-1000 ease-out"
          style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(16px)" }}
        >
          <Eyebrow light>About us</Eyebrow>
        </div>
        <h1 className="mb-5 mt-5 max-w-4xl text-[60px] leading-[0.98] lg:text-[112px]">
          <WordReveal text="Elevating spaces through thoughtful design." run={ready} delay={200} step={90} />
        </h1>
        <p
          className="max-w-md text-base leading-[1.7] text-[#e6d6be] transition-all duration-1000 ease-out lg:max-w-xl lg:text-xl"
          style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(16px)", transitionDelay: "900ms" }}
        >
          Élan Luxe Interiors is a Lagos-based design studio creating refined, functional and memorable spaces.
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-6 text-center text-[11px] tracking-[0.2em] text-[#e6d6be]">
        SCROLL
        <span className="relative mx-auto mt-2 block h-8 w-px overflow-hidden bg-[#e6d6be]/30">
          <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-[#e6d6be]" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(300%)}}`}</style>
    </section>
  );
}