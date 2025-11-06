import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Navbar() {
  const navRef = useRef();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-gradient-to-r from-black/60 via-gray-900/70 to-black/60 border-b border-gray-800/50 shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-3 focus:outline-none"
          aria-label="Go to top / hero"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 text-xl font-bold tracking-wide">
            Vighnesh Lakhan
          </span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium">
          {["hero", "about", "projects", "contact"].map((section) => (
            <li
              key={section}
              onClick={() => scrollToSection(section)}
              className="relative cursor-pointer text-gray-300 hover:text-white transition-all duration-300 group"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </li>
          ))}
        </ul>

        {/* Hamburger for Mobile */}
        <div
          className="md:hidden cursor-pointer space-y-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-6 h-0.5 bg-gradient-to-r from-blue-400 to-pink-400"></div>
          <div className="w-6 h-0.5 bg-gradient-to-r from-blue-400 to-pink-400"></div>
          <div className="w-6 h-0.5 bg-gradient-to-r from-blue-400 to-pink-400"></div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-gradient-to-b from-black/90 via-gray-900/95 to-black/90 text-center py-4 space-y-3 border-t border-gray-800/50">
          {["hero", "about", "projects", "contact"].map((section) => (
            <div
              key={section}
              onClick={() => scrollToSection(section)}
              className="text-gray-300 hover:text-white text-lg tracking-wide transition-colors"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
