import { Fragment } from "react";
import { projects } from "../../data/projects";
import Marquee from "../shared/Marquee";
import ProjectCard from "./ProjectCard";

const PATTERN = ["f", "h", "h", "w", "h", "h"];

export default function ProjectGrid({ filter }) {
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="grid grid-cols-2 gap-[3px] lg:grid-cols-6" key={filter}>
      {list.map((p, i) => (
        <Fragment key={p.slug}>
          <ProjectCard project={p} index={i} kind={PATTERN[i % PATTERN.length]} />

          {/* Band after the 6th project, only when more follow */}
          {i === 5 && list.length > 6 && (
            <div className="col-span-2 bg-walnut py-14 lg:col-span-6 lg:py-24">
              <Marquee items={["Every space", "made once"]} size="text-[68px] lg:text-[120px]" className="py-2" speed={34} />
              <Marquee
                items={["9 projects", "1 standard"]}
                size="text-[28px] lg:text-[44px]"
                solid
                reverse
                speed={40}
                className="mt-4 py-2"
              />
            </div>
          )}
        </Fragment>
      ))}
    </section>
  );
}