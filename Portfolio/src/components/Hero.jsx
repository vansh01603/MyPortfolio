import { useEffect, useState } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaArrowLeft,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

const roles = [
  "Backend Java Developer",
  "Full Stack Developer",
  "Spring Boot Developer",
  "React Developer",
  "Software Engineer",
];

const slides = [
  {
  number: "01",
    title: "AI Code Review",
    subtitle: "AI + Full Stack",
    description:
      "An AI-powered system for code review, bug detection, quality analysis and refactoring.Built with custom API rate limiting to control request frequency and optimize AI API usage.",
    tags: ["Java", "Spring Boot", "React", "AI"],
  },
  {
    number: "02",
    title: "Codify",
    subtitle: "MERN Stack",
    description:
      "A full-stack platform built with MongoDB, Express, React and Node.js.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    number: "03",
    title: "LeetCode",
    subtitle: "Problem Solving",
    description:
      "300+ problems solved while continuously improving algorithms and data structures.",
    tags: ["DSA", "Java", "Algorithms"],
  },
  {
    number: "04",
    title: "LLD Projects",
    subtitle: "Object Oriented Design",
    description:
      "Designed real-world systems using Java, OOP and low-level design principles.",
    tags: ["Java", "OOP", "LLD"],
  },
];

function RoleSwitcher() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mb-6 h-6 overflow-hidden">
      <p
        key={index}
        className="role-animation text-sm font-medium uppercase tracking-[0.3em] text-white/40"
      >
        {roles[index]}
      </p>
    </div>
  );
}

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next");

  const next = () => {
    setDirection("next");
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const previous = () => {
    setDirection("previous");
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[current];

  return (
    <div className="w-full max-w-xl">

      <div
        onClick={next}
        className="group relative min-h-[430px] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-8 backdrop-blur-xl transition duration-500 hover:border-white/20 hover:bg-white/[0.04] md:p-10"
      >

        <div className="absolute right-8 top-4 select-none text-8xl font-bold text-white/[0.025]">
          {slide.number}
        </div>

        <div
          key={current}
          className={`relative z-10 ${
            direction === "next"
              ? "carousel-next"
              : "carousel-previous"
          }`}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/30">
            {slide.number} / 04
          </p>

          <h3 className="mt-16 text-4xl font-semibold tracking-tight md:text-5xl">
            {slide.title}
          </h3>

          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/30">
            {slide.subtitle}
          </p>

          <p className="mt-8 max-w-md text-base leading-7 text-white/45">
            {slide.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {slide.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 right-8 flex items-center gap-2 text-xs text-white/25 transition group-hover:text-white/60">
          Next
          <FaArrowRight size={10} />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">

        <button
          onClick={(e) => {
            e.stopPropagation();
            previous();
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition hover:border-white/30 hover:text-white"
        >
          <FaArrowLeft size={12} />
        </button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > current ? "next" : "previous");
                setCurrent(index);
              }}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                current === index
                  ? "w-8 bg-white"
                  : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition hover:border-white/30 hover:text-white"
        >
          <FaArrowRight size={12} />
        </button>

      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-28">
        <div className="grid min-h-[calc(100vh-80px)] items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT */}
          <div>

            <RoleSwitcher />

            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
              Hi, I'm{" "}
              <span>Vansh Narang</span>

              <br />

              I build things

              <br />

              that{" "}
              <span className="text-white/35">
                work.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/45">
              Software developer focused on Java, Spring Boot, React and
              MongoDB. I build full-stack applications, AI-powered systems
              and scalable backend solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90"
              >
                View Projects
              </a>

              <a
                href="/Vansh_Narang_Resume(1).pdf"
                target="_blank"
                className="rounded-full border border-white/15 px-6 py-3 font-medium transition hover:border-white/30 hover:bg-white/5"
              >
                Resume ↗
              </a>

            </div>

            <div className="mt-12 flex gap-10">

              <div>
                <p className="text-2xl font-semibold">
                  300+
                </p>
                <p className="mt-1 text-sm text-white/30">
                  Problems Solved
                </p>
              </div>

              <div>
                <p className="text-2xl font-semibold">
                  1900+
                </p>
                <p className="mt-1 text-sm text-white/30">
                  LeetCode Rating
                </p>
              </div>

              <div>
                <p className="text-2xl font-semibold">
                  Java
                </p>
                <p className="mt-1 text-sm text-white/30">
                  Primary Language
                </p>
              </div>

            </div>

            <div className="mt-10 flex gap-4">

              <SocialIcon
                href="https://github.com/vansh01603"
                label="GitHub"
              >
                <FaGithub />
              </SocialIcon>

              <SocialIcon
                href="https://linkedin.com/in/vansh-narang-26443a301"
                label="LinkedIn"
                className="hover:text-[#0A66C2]"
              >
                <FaLinkedin />
              </SocialIcon>

              <SocialIcon
                href="https://leetcode.com/u/Vansh_Narang16/"
                label="LeetCode"
                className="hover:text-[#FFA116]"
              >
                <SiLeetcode />
              </SocialIcon>

              <SocialIcon
                href="mailto:narangvansh0006@gmail.com"
                label="Email"
                className="hover:text-[#EA4335]"
              >
                <FaEnvelope />
              </SocialIcon>

            </div>
          </div>

          {/* RIGHT */}
          <div>
            <HeroCarousel />
          </div>

        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, children, className = "" }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      aria-label={label}
      className={`group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/40 transition duration-300 hover:border-white/20 hover:bg-white/5 ${className}`}
    >
      <span className="text-lg transition">
        {children}
      </span>
    </a>
  );
}

export default Hero;