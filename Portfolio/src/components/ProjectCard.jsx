function ProjectCard({
  number,
  title,
  description,
  tech,
  projects,
  github,
  live,
}) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.04]">

      <div className="flex items-center justify-between">
        <span className="text-sm text-white/30">
          {number}
        </span>

        <span className="text-xs uppercase tracking-widest text-white/30">
          Project
        </span>
      </div>

      <h3 className="mt-16 text-2xl font-semibold">
        {title}
      </h3>

      <p className="mt-4 leading-relaxed text-white/50">
        {description}
      </p>

      {/* LLD Projects */}
      {projects && (
        <div className="mt-6 flex flex-wrap gap-2">
          {projects.map((project) => (
            <span
              key={project}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/60"
            >
              {project}
            </span>
          ))}
        </div>
      )}

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-8 flex gap-5 text-sm">
        {github !== "#" && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="text-white/50 transition hover:text-white"
          >
            GitHub →
          </a>
        )}

        {live !== "#" && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="text-white/50 transition hover:text-white"
          >
            Live Demo →
          </a>
        )}
      </div>

    </article>
  );
}

export default ProjectCard;