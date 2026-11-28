import HeroSlider from "../components/HeroSlider";
import Intro from "../components/Intro";
import Services from "../components/Services";
import BeforeAfter from "../components/BeforeAfter";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import Consultation from "../components/Consultation";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Testimonials />
      <Intro />
      <Services />
      <BeforeAfter />
      <Process />
      <Consultation />
    </>
  );
}