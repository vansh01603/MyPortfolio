function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <a
          href="#home"
          className="text-xl font-bold tracking-tight"
        >
          VN<span className="text-white/40">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a href="#about" className="transition hover:text-white">
            About
          </a>

          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>

          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>

          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white hover:text-black"
        >
          Let's Talk
        </a>

      </div>
    </nav>
  );
}

export default Navbar;