import { Link } from "react-router-dom";
import Reveal from "../Reveal";

export default function CtaBand() {
  return (
    <section className="px-5 pb-16 lg:px-20 lg:pb-28">
      <Reveal className="mx-auto max-w-[1280px] border border-hair bg-linear-to-b from-linen to-ivory px-7 py-14 text-center lg:py-24">
        <h2 className="mb-4 font-serif text-4xl leading-[1.1] lg:text-6xl">Ready to begin your project?</h2>
        <p className="mx-auto mb-8 max-w-md text-[15.5px] leading-[1.7] text-mute lg:text-lg">
          Tell us about your space and we will return with a tailored proposal within two working days.
        </p>
        <Link to="/#consultation" className="btn btn-dark">Book a Consultation</Link>
      </Reveal>
    </section>
  );
}