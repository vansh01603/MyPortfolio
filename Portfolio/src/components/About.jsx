function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10 py-32"
    >
      <div className="mx-auto max-w-6xl px-6">

        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/30">
          About
        </p>

        <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
          I enjoy turning ideas into{" "}
          <span className="text-white/40">
            real software.
          </span>
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/50">
          I'm a BCA graduate and software developer who enjoys solving
          problems and building applications. My main focus is backend
          development with Java and Spring Boot, while also working with
          React to create complete full-stack products.
        </p>

      </div>
    </section>
  );
}

export default About;