import React, { useEffect, useRef } from "react";
import { motion as Motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projects from "../data/project.json";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef();

  useEffect(() => {
    const el = sectionRef.current;
    gsap.fromTo(
      el.querySelectorAll(".fade-up"),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 px-6 md:px-16 bg-gradient-to-b from-black via-gray-900 to-gray-950 text-gray-100 overflow-hidden"
    >
      {/* Subtle glow behind */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)] blur-3xl"></div>

      <h2 className="fade-up text-5xl font-extrabold text-center mb-20 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400">
        My Projects
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {projects.map((p) => (
          <Motion.div
            key={p.id}
            whileHover={{
              y: -10,
              boxShadow: "0px 12px 40px rgba(59,130,246,0.25)",
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="fade-up bg-gray-900/60 backdrop-blur-md border border-gray-800/70 rounded-2xl overflow-hidden shadow-lg hover:border-blue-500/50 transition-all duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <div className="p-6 flex flex-col justify-between h-52">
              <div>
                <h3 className="text-2xl font-semibold text-gray-100 mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                  {p.description}
                </p>
              </div>

              <div className="flex justify-between items-center mt-4">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 hover:opacity-80 transition-all"
                >
                  Visit ↗
                </a>
                <span className="text-xs text-gray-500">#{p.tags?.join(" ")}</span>
              </div>
            </div>
          </Motion.div>
        ))}
      </div>

      <div className="fade-up mt-16 text-center text-gray-400 italic">
        <p>“Transforming ideas into living code.”</p>
      </div>
    </section>
  );
}
