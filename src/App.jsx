import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import Intro from "./components/Intro";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Consultation from "./components/Consultation";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main className="pt-[68px] lg:pt-[176px]">
        <HeroSlider />
        <Intro />
        <Services />
        <BeforeAfter />
        <Process />
        <Testimonials />
        <Consultation />
      </main>
      <Footer />
    </div>
  );
}