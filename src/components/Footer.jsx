import React from "react";
import { motion } from "framer-motion"; // eslint-disable-line

const socialLinks = [
  {
    href: "https://github.com/yourusername",
    icon: "fa-brands fa-github",
    label: "GitHub",
    color: "hover:text-blue-400",
  },
  {
    href: "https://linkedin.com/in/yourusername",
    icon: "fa-brands fa-linkedin",
    label: "LinkedIn",
    color: "hover:text-blue-400",
  },
  {
    href: "mailto:your.email@example.com",
    icon: "fa-solid fa-envelope",
    label: "Email",
    color: "hover:text-pink-400",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleLike = () => {
    alert("✨ Thanks for liking my portfolio! You made my day 😄");
  };

  const handleShare = async () => {
    const shareData = {
      title: "Vighnesh Lakhan Portfolio",
      text: "Check out this awesome developer portfolio by Vighnesh Lakhan!",
      url: window.location.href,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else alert("🔗 Copy and share this link: " + window.location.href);
    } catch (err) {
      console.log("Share failed:", err);
    }
  };

  return (
    <footer className="bg-gradient-to-t from-black via-gray-900 to-gray-950 border-t border-gray-800 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center space-y-6">
        
        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-lg md:text-xl font-semibold text-gray-100"
        >
          Designed & Built by{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400">
            Vighnesh Lakhan
          </span>
        </motion.h3>

        {/* Social Links */}
        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex gap-6 text-2xl"
        >
          {socialLinks.map(({ href, icon, label, color }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`${color} transition-transform hover:scale-125`}
              >
                <i className={icon}></i>
              </a>
            </li>
          ))}
        </motion.ul>

        {/* Like & Share Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex gap-4 mt-2"
        >
          <button
            onClick={handleLike}
            className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md hover:opacity-90 transition-all"
          >
            👍 Like
          </button>
          <button
            onClick={handleShare}
            className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-md hover:opacity-90 transition-all"
          >
            🔗 Share
          </button>
        </motion.div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xs text-gray-500"
        >
          {year}{" "}
        </motion.p>
      </div>
    </footer>
  );
}
