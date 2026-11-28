import useParallax from "../../hooks/useParallax";
import Reveal from "../Reveal";
import Eyebrow from "../shared/Eyebrow";
import { founder } from "../../imageAssets";

export default function Founder() {
  const imgRef = useParallax(0.1);

  return (
    <section className="lg:grid lg:grid-cols-2">
      <div className="relative h-[540px] overflow-hidden bg-linen lg:h-auto lg:min-h-[820px]">
        <img
          ref={imgRef}
          src={founder}
          alt="Founder and principal designer"
          className="absolute inset-0 h-full w-full object-cover object-top will-change-transform"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#1e140e]/50" />
      </div>

      <div className="flex flex-col justify-center px-5 pb-16 pt-14 lg:px-20 lg:py-24">
        <Reveal>
          <Eyebrow>Meet the founder</Eyebrow>
          <h2 className="mb-2.5 mt-5 font-serif text-[46px] leading-[1.05] lg:text-[64px]">The designer behind the studio.</h2>
          <p className="mb-7 font-serif text-[21px] italic text-bronze">Kester Onyemaechi, Principal Designer</p>
        </Reveal>
        <Reveal delay={150}>
          <blockquote className="mb-7 border-l-2 border-[#c99a5e] pl-5 font-serif text-[27px] leading-[1.3] lg:text-[34px]">
            I combine creativity, technical expertise, and meticulous attention to detail to deliver interiors tailored to each client’s lifestyle, business objectives, and vision.
          </blockquote>
          <p className="mb-4 text-base leading-normal text-mute lg:text-[15px]">
            Kester holds a Diploma in Professional Interior Design from the National Design Academy, United Kingdom, one of the world’s leading institutions for design education. Her training has equipped her with expertise in space planning, interior styling, material specification, furniture selection, lighting design, and project coordination.
          </p>
          <p className="text-base leading-normal text-mute lg:text-[15px]">
            Through the use of advanced design technology, detailed drawings, and high-quality 3D visualizations, she transforms concepts into thoughtfully executed spaces that balance aesthetics, functionality, and user experience.
          </p>
        </Reveal>
      </div>
    </section>
  );
}