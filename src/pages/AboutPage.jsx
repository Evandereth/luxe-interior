import AboutHero from "../components/about/AboutHero";
import Marquee from "../components/shared/Marquee";
import AboutIntro from "../components/about/AboutIntro";
import MissionVision from "../components/about/MissionVision";
import Approach from "../components/about/Approach";
import AudienceRail from "../components/about/AudienceRail";
import GalleryBento from "../components/about/GalleryBento";
import Values from "../components/about/Values";
import Founder from "../components/about/Founder";
import DesignProcess from "../components/about/DesignProcess";
import WhyChoose from "../components/about/WhyChoose";
import ClientsTestimonial from "../components/about/ClientsTestimonial";
import PageCta from "../components/shared/PageCta";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Marquee items={["Creativity", "Functionality", "Detail"]} />
      <AboutIntro />
      <MissionVision />
      <Approach />
      <AudienceRail />
      <GalleryBento />
      <Values />
      <Founder />
      <DesignProcess />
      <WhyChoose />
      <ClientsTestimonial />
      <PageCta
        eyebrow="Start a project"
        title="Let’s design your space."
        text="Tell us about your project and we will return with a tailored proposal within two working days."
      />
    </>
  );
}