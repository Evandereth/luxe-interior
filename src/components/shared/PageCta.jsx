import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import Eyebrow from "./Eyebrow";
import useParallax from "../../hooks/useParallax";
import { amberPenthouse } from "../../imageAssets";

export default function PageCta({ eyebrow, title, text, tone = "image", image = amberPenthouse }) {
  const imgRef = useParallax(0.1);
  const dark = tone === "image";

  return (
    <section className={`relative overflow-hidden px-6 py-24 text-center lg:py-40 ${dark ? "text-[#fbf3e4]" : "bg-linen"}`}>
      {dark && (
        <>
          <img ref={imgRef} src={image} alt="" className="absolute inset-0 h-full w-full object-cover will-change-transform" />
          <div className="absolute inset-0 bg-linear-to-b from-[#190f0a]/50 to-[#190f0a]/75" />
        </>
      )}
      <Reveal className="relative mx-auto max-w-3xl">
        {eyebrow && <Eyebrow light={dark} center className="mb-5">{eyebrow}</Eyebrow>}
        <h2 className="mb-4 font-serif text-5xl leading-[1.05] lg:text-7xl">{title}</h2>
        <p className={`mx-auto mb-8 max-w-md text-base leading-[1.7] lg:text-lg ${dark ? "text-[#e6d6be]" : "text-mute"}`}>{text}</p>
        <Link to="/#consultation" className={`btn ${dark ? "btn-gold" : "btn-dark"}`}>Book a Consultation</Link>
      </Reveal>
    </section>
  );
}