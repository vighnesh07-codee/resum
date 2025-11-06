import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef();

  useEffect(() => {
    const el = aboutRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
      },
    });

    // Text animations
    tl.fromTo(
      el.querySelectorAll(".fade-up"),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      }
    );

    // Logo card animations
    gsap.fromTo(
      el.querySelectorAll(".tech-logo"),
      { scale: 0.6, opacity: 0, rotateY: 60 },
      {
        scale: 1,
        opacity: 1,
        rotateY: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
        },
      }
    );
  }, []);

  const skills = [
    {
      name: "React",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      link: "https://react.dev/",
    },
    {
      name: "Node.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      link: "https://nodejs.org/",
    },
    {
      name: "Express",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      link: "https://expressjs.com/",
    },
    {
      name: "MongoDB",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      link: "https://www.mongodb.com/",
    },
    {
      name: "GSAP",
      logo: "https://avatars.githubusercontent.com/u/2386673?v=4",
      link: "https://gsap.com/",
    },
    {
      name: "Tailwind",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr1m9FA5jIw1LXaCluN9hulCZ57y6elpYNkRbwFYE94vZB8yRs03Yh2QgVKsumGsrbnrE&usqp=CAU",
      link: "https://tailwindcss.com/",
    },
    {
      name: "JavaScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
  ];

  return (
    <section
      ref={aboutRef}
      id="about"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-16 py-20 fade-up"
    >
      <h2 className="fade-up text-5xl font-bold mb-8 text-gray-100">
        About Me
      </h2>

      <div className="fade-up max-w-3xl mb-12">
        <p className="text-lg text-gray-400 leading-relaxed">
          I’m <span className="text-blue-400 font-semibold">Vighnesh</span>, a passionate{" "}
          <span className="text-pink-400">MERN Stack Developer</span> who loves turning
          creative ideas into interactive web experiences.
          <br />
          My focus is on building clean, responsive, and animated interfaces using{" "}
          <span className="text-green-400">React, GSAP, and TailwindCSS</span>.
        </p>
      </div>

      {/* Tech Logos */}
      <div className="fade-up flex flex-wrap justify-center gap-8">
        {skills.map(({ name, logo, link }, index) => (
          <a
            key={index}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="tech-logo bg-white/5 border border-white/10 rounded-2xl p-5 w-28 h-28 flex flex-col justify-center items-center backdrop-blur-md hover:scale-105 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
          >
            <img src={logo} alt={name} className="w-10 h-10 mb-2" />
            <span className="text-sm text-gray-300">{name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
