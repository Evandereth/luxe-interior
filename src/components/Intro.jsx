import useInView from "../hooks/useInView";
import Reveal from "./Reveal";


const TEXT =
  "ELAN Luxe Interiors is a Lagos based Luxury Interior Design studio creating sophisticated residential and commercial spaces tailored to each client's lifestyle, vison and atmosphere.";

export default function Intro() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const words = TEXT.split(" ");

  return (
    <section ref={ref} className="px-6 py-15 text-center lg:px-[300px] lg:py-20">
      <p className="font-serif text-[28px] leading-[1.3] tracking-tight sm:text-4xl lg:text-[40px]">
        {words.map((w, i) => (
          <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
            <span
              className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: inView ? "translateY(0)" : "translateY(110%)",
                transitionDelay: `${i * 55}ms`,
              }}
            >
              {w}
            </span>
          </span>
        ))}
      </p>
      <Reveal delay={300}>
        <button className="my-10">
          <a href="#" className="btn btn-dark">About Us</a>
        </button>
      </Reveal>
      
      
    </section>
  );
}