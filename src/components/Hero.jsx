import { useEffect, useRef } from "react";
import gsap from "gsap";
import png from "../assets/my.png";

export default function Hero() {
  const titleRef = useRef();
  const subtitleRef = useRef();
  const buttonRef = useRef();
  const imageRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 80, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.4 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2 },
        "-=0.8"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.6"
      )
      .fromTo(
        imageRef.current,
        { opacity: 0, x: 100, rotate: 10, scale: 0.9 },
        { opacity: 1, x: 0, rotate: 0, scale: 1, duration: 1.2 },
        "-=1"
      );
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col-reverse md:flex-row justify-center items-center text-center md:text-left 
                 bg-gradient-to-b from-black via-gray-900 to-gray-950 text-gray-100 px-8 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)] blur-3xl"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-pink-500 rounded-full animate-ping-slow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              opacity: 0.5,
            }}
          ></div>
        ))}
      </div>

      {/* Left: Text Content */}
      <div className="max-w-2xl md:w-1/2 relative z-10 space-y-6">
        <h1
          ref={titleRef}
          className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
                     bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
        >
          Hi, I’m Vighnesh — MERN Developer 🚀
        </h1>

        <p
          ref={subtitleRef}
          className="text-gray-400 text-lg md:text-xl leading-relaxed"
        >
          I build digital experiences powered by{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400 font-medium">
            React, GSAP, and TailwindCSS
          </span>
          . Where interactivity meets creativity.
        </p>

        <div ref={buttonRef} className="flex justify-center md:justify-start gap-6 pt-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-500 to-purple-600 
                       text-white shadow-lg hover:opacity-90 hover:scale-105 transform transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-pink-500 to-red-500 
                       text-white shadow-lg hover:opacity-90 hover:scale-105 transform transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right: Hero Image */}
      <div className="md:w-1/2 flex justify-center items-center mt-10 md:mt-0 relative z-10">
        <img
          ref={imageRef}
          src={png} // 👉 put your PNG in /public folder
          alt="Vighnesh portrait"
          className="w-64 md:w-80 rounded-full border-4 border-transparent 
                      shadow-2xl"
        />
      </div>
    </section>
  );
}
