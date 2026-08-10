import { useEffect, useState } from "react";

const FILES = [
  {
    name: "developer.jsx",
    role: "Software Engineer",
    stack: ["Java", "Spring Boot", "React", "MongoDB"],
  },
  {
    name: "backend.java",
    role: "Backend Developer",
    stack: ["Java", "Spring Boot", "MySQL", "Docker"],
  },
  {
    name: "fullstack.jsx",
    role: "Full Stack Developer",
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
];

function DeveloperWindow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % FILES.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const file = FILES[index];

  return (
    <div className="animate-float relative w-full max-w-lg">
      
      {/* Glow */}
      <div className="absolute -inset-8 rounded-3xl bg-white/[0.03] blur-3xl" />

      {/* Window */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808]/90 shadow-2xl backdrop-blur-xl">

        {/* Window Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>

          <span key={`name-${index}`} className="role-animation text-xs text-white/30">
            {file.name}
          </span>

          <div className="w-12" />

        </div>

        {/* Code */}
        <div key={`code-${index}`} className="role-animation p-6 font-mono text-sm leading-7">

          <p>
            <span className="text-purple-400">const</span>{" "}
            <span className="text-blue-300">developer</span>{" "}
            = {"{"}
          </p>

          <p className="pl-6">
            <span className="text-white/40">name:</span>{" "}
            <span className="text-green-300">
              "Vansh"
            </span>,
          </p>

          <p className="pl-6">
            <span className="text-white/40">role:</span>{" "}
            <span className="text-green-300">
              "{file.role}"
            </span>,
          </p>

          <p className="pl-6">
            <span className="text-white/40">location:</span>{" "}
            <span className="text-green-300">
              "India"
            </span>,
          </p>

          <p className="pl-6">
            <span className="text-white/40">stack:</span> [
          </p>

          {file.stack.map((item) => (
            <p key={item} className="pl-12 text-yellow-300">
              "{item}",
            </p>
          ))}

          <p className="pl-6">
            ]
          </p>

          <p>
            {"}"};
          </p>

          {/* Terminal */}
          <div className="mt-6 rounded-xl border border-white/10 bg-black/50 p-4">

            <div className="flex items-center gap-2">

              <span className="text-green-400">
                $
              </span>

              <span className="text-white/50">
                npm run build
              </span>

            </div>

            <p className="mt-2 text-white/30">
              Building portfolio...
            </p>

            <p className="text-green-400">
              ✓ Ready to deploy
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default DeveloperWindow;