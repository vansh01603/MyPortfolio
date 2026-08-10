const skills = {
  Languages: ["Java", "C++", "Python", "JavaScript"],
  Frontend: ["React", "HTML", "CSS"],
  Backend: ["Spring Boot","java", "Node.js", "Express", "REST APIs"],
  Database: ["MongoDB", "MySQL"],
  Concepts: ["DSA", "OOP", "LLD", "JWT"],
  Tools: ["Git", "GitHub", "Postman", "MongoDB Atlas"],
};

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[0.3em] text-white/30">
          Skills
        </p>

        <h2 className="mt-6 text-4xl font-semibold md:text-6xl">
          My toolkit.
        </h2>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20"
            >
              <h3 className="text-sm uppercase tracking-[0.2em] text-white/30">
                {category}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-3 py-2 text-sm text-white/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;