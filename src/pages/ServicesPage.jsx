import ServicesHero from "../components/services/ServicesHero";
import JumpNav from "../components/services/JumpNav";
import WhyUs from "../components/services/WhyUs";
import ServiceSection from "../components/services/ServiceSection";
import { Label, Chips, IconRows, CardGrid, Checklist, BestFor, TextLink, ImageReveal } from "../components/services/Blocks";
import MoodBoard from "../components/services/MoodBoard";
import FloorPlan from "../components/services/FloorPlan";
import VirtualConsult from "../components/services/VirtualConsult";
import Journey from "../components/services/Journey";
import CtaBand from "../components/services/CtaBand";
import * as d from "../data/servicesPage";
import { amberPenthouse, ivoryResidence, maisonDoree, noirLounge } from "../imageAssets";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <JumpNav />
      <WhyUs />

      <ServiceSection
        id="residential" index={1} title="Residential Interior Design"
        description="We create sophisticated living environments designed around comfort, lifestyle and personal expression."
        media={<ImageReveal src={ivoryResidence} alt="Light through an arched window" />}
      >
        <Label>Services include</Label>
        <Chips items={d.residential} />
        <BestFor>Homeowners seeking a refined and cohesive interior experience.</BestFor>
      </ServiceSection>

      <ServiceSection
        id="commercial" index={2} tone="linen" flip
        title="Commercial Interior Design"
        description="We design functional and visually compelling spaces that enhance customer experience, strengthen brand identity and support business growth."
        media={
          <div className="grid grid-cols-2 gap-2.5">
            <ImageReveal src={noirLounge} alt="Office interior" className="h-[190px] lg:h-[560px]" />
            <ImageReveal src={ivoryResidence} alt="Lounge interior" className="h-[190px] lg:h-[560px]" />
          </div>
        }
      >
        <Label>Industries we serve</Label>
        <IconRows items={d.industries} />
        <Label>Focus areas</Label>
        <Chips items={d.focusAreas} />
      </ServiceSection>

      <ServiceSection
        id="hospitality" index={3}
        title="Hospitality Design"
        description="We create immersive guest experiences through thoughtful design, atmosphere and attention to detail."
        media={<ImageReveal src={maisonDoree} alt="Hospitality suite" />}
      >
        <Label>Project types</Label>
        <CardGrid items={d.hospitality} />
      </ServiceSection>

      <ServiceSection
        id="design" index={4} tone="linen" flip
        title="Design Development & Visualization"
        description="Our design development process allows clients to fully visualize their project before implementation."
        media={<MoodBoard />}
      >
        <Label>Our deliverables</Label>
        <Checklist items={d.designDeliverables} />
        <TextLink href="#consultation">View presentation</TextLink>
      </ServiceSection>

      <ServiceSection
        id="technical" index={5}
        title="Technical Documentation"
        description="Detailed drawings and specifications are prepared to guide contractors, vendors and project teams throughout implementation."
        media={<FloorPlan />}
      >
        <Label>Deliverables</Label>
        <CardGrid items={d.technical} />
      </ServiceSection>

      <ServiceSection
        id="execution" index={6} tone="linen" flip
        title="Project Execution and Styling"
        description="From procurement to installation and final styling, we oversee every detail to ensure a seamless and elevated project experience."
        media={<ImageReveal src={amberPenthouse} alt="Styled interior" />}
      >
        <Label>Services include</Label>
        <Chips items={d.execution} />
      </ServiceSection>

      <VirtualConsult />
      <Journey />
      <CtaBand />
    </>
  );
}