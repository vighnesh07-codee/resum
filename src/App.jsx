import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // GSAP fade-in animations
    const sections = gsap.utils.toArray(".fade-in");

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { autoAlpha: 0, y: 50 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Cleanup
    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative text-white overflow-hidden">
      {/* 🔥 Global gradient background same as Hero */}
      <div className="fixed inset-0 bg-linear-to-br from-gray-900 via-black to-gray-950 -z-10" />

      <Navbar />

      <main>
        {/* Hero Section */}
        <section
          id="Home"
          className="min-h-screen flex items-center justify-center fade-in"
        >
          <Hero />
        </section>

        {/* About Section */}
        <section
          id="about"
          className="min-h-screen flex items-center justify-center fade-in"
        >
          <About />
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="min-h-screen flex items-center justify-center fade-in"
        >
          <Projects />
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="min-h-screen flex items-center justify-center fade-in"
        >
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
