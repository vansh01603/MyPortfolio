import { SiLeetcode } from "react-icons/si";

function Achievements() {
  return (
    <section className="border-t border-white/5 py-32">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <p className="text-sm uppercase tracking-[0.3em] text-white/30">
          Problem Solving
        </p>

        {/* Achievement Card */}
        <div className="mt-10 flex flex-col justify-between gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:flex-row md:items-center md:p-12">

          {/* Left */}
          <div>

            <div className="flex items-center gap-4">

              <SiLeetcode
                className="text-3xl"
                style={{ color: "#FFA116" }}
              />

              <h2 className="text-3xl font-semibold">
                LeetCode
              </h2>

            </div>

            <p className="mt-5 max-w-xl leading-7 text-white/45">
              Consistently practicing data structures and algorithms
              to strengthen problem-solving and competitive programming
              skills.
            </p>

          </div>

          {/* Stats */}
          <div className="flex gap-12 md:gap-16">

            <div>
              <p className="text-4xl font-semibold">
                300+
              </p>

              <p className="mt-2 text-sm text-white/30">
                Problems
              </p>
            </div>

            <div>
              <p className="text-4xl font-semibold">
                1900+
              </p>

              <p className="mt-2 text-sm text-white/30">
                Rating
              </p>
            </div>

          </div>

        </div>

        {/* Profile Link */}
        <div className="mt-6">
          <a
            href="https://leetcode.com/u/Vansh_Narang16/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/35 transition hover:text-[#FFA116]"
          >
            View LeetCode Profile
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Achievements;