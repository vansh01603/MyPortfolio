import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/5 py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm uppercase tracking-[0.3em] text-white/30">
          Contact
        </p>

        <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight md:text-7xl">
          Have an opportunity?

          <span className="text-white/35">
            {" "}Let's talk.
          </span>
        </h2>

        <a
          href="mailto:narangvansh0006@gmail.com"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-medium text-black transition hover:bg-white/90"
        >
          <FaEnvelope />
          Get in touch
        </a>

        <div className="mt-12 flex gap-4">

          <a
            href="https://github.com/vansh01603"
            target="_blank"
            rel="noreferrer"
            className="group text-white/30 transition hover:text-white"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://linkedin.com/in/vansh-narang-26443a301"
            target="_blank"
            rel="noreferrer"
            className="text-white/30 transition hover:text-[#0A66C2]"
          >
            <FaLinkedin size={22} />
          </a>

          <a
            href="https://leetcode.com/u/Vansh_Narang16/"
            target="_blank"
            rel="noreferrer"
            className="text-white/30 transition hover:text-[#FFA116]"
          >
            <SiLeetcode size={22} />
          </a>

          <a
            href="mailto:narangvansh0006@gmail.com"
            className="text-white/30 transition hover:text-[#EA4335]"
          >
            <FaEnvelope size={22} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;