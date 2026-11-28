import { useState } from "react";
import PortfolioHero from "../components/portfolio/PortfolioHero";
import FilterBar from "../components/portfolio/FilterBar";
import ProjectGrid from "../components/portfolio/ProjectGrid";
import PageCta from "../components/shared/PageCta";
import { projects } from "../data/projects";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  return (
    <>
      <PortfolioHero total={projects.length} />
      <FilterBar value={filter} onChange={setFilter} />
      <ProjectGrid filter={filter} />
      <PageCta
        tone="linen"
        eyebrow="Start a project"
        title="Have a space in mind?"
        text="Tell us about it and we will return with a tailored proposal within two working days."
      />
    </>
  );
}