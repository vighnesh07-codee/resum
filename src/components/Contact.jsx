import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line

export default function Contact() {
  // ✅ Function to send form data to Formspree
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const response = await fetch("https://formspree.io/f/mpwovykb", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      alert("✅ Your message has been sent successfully!");
      e.target.reset();
    } else {
      alert("❌ Something went wrong. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center text-gray-100 px-6 md:px-16 py-20 text-center"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-pink-400 text-transparent bg-clip-text"
      >
        Let’s Connect ✉️
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-gray-400 max-w-2xl mb-12"
      >
        Whether you have a project idea, want to collaborate, or just wish to
        say hello — I’d love to hear from you. I usually reply within 24 hours.
      </motion.p>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-lg bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-lg space-y-5 text-left"
      >
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            className="w-full px-4 py-2 rounded-lg bg-black/40 border border-gray-700 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 rounded-lg bg-black/40 border border-gray-700 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Message
          </label>
          <textarea
            name="message"
            rows="4"
            placeholder="Write your message here..."
            className="w-full px-4 py-2 rounded-lg bg-black/40 border border-gray-700 focus:border-pink-400 focus:ring-1 focus:ring-pink-400 outline-none transition-all resize-none"
            required
          ></textarea>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-500 font-semibold text-white shadow-md hover:opacity-90 transition-all"
        >
          Send Message 🚀
        </motion.button>
      </motion.form>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="flex gap-8 mt-12 text-2xl"
      >
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition-colors"
        >
          <i className="fa-brands fa-github"></i>
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition-colors"
        >
          <i className="fa-brands fa-linkedin"></i>
        </a>
        <a
          href="mailto:your.email@example.com"
          className="hover:text-pink-400 transition-colors"
        >
          <i className="fa-solid fa-envelope"></i>
        </a>
      </motion.div>
    </section>
  );
}
