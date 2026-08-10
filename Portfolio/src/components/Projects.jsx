import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/10 py-32"
    >
      <div className="mx-auto max-w-6xl px-6">

        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/30">
          Projects
        </p>

        <h2 className="text-3xl font-semibold md:text-5xl">
          Things I've built
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {projects.map((project) => (
            <ProjectCard
              key={project.number}
              {...project}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;