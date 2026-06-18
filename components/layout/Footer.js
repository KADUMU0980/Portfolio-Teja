"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

const footerLinks = [
  { name: "About",      href: "#about"      },
  { name: "Skills",     href: "#skills"     },
  { name: "Projects",   href: "#projects"   },
  { name: "Experience", href: "#experience" },
  { name: "Contact",    href: "#contact"    },
];

const socials = [
  { href: "https://github.com/KADUMU0980",                              Icon: FaGithub,  label: "GitHub"   },
  { href: "https://www.linkedin.com/in/sri-sai-teja-reddy-b25184343/", Icon: FaLinkedin, label: "LinkedIn" },
  { href: "mailto:srisaiteja384@gmail.com",                           Icon: Mail,       label: "Email"   },
];

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        borderTop: "1px solid var(--border-color)",
        paddingBlock: "56px",
        background: "var(--bg-primary)",
      }}
    >
      {/* Glow accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "60%", height: "80px",
          background: "var(--primary)", opacity: 0.12,
          filter: "blur(60px)", borderRadius: "0 0 50% 50%",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center gap-6">

          {/* Logo */}
          <a href="#" className="font-space font-bold text-2xl text-gradient">
            &lt; Sri Sai Teja /&gt;
          </a>

          <p style={{ color: "var(--text-secondary)", maxWidth: "380px", fontSize: "0.95rem" }}>
            Crafting digital experiences, one component at a time.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-all duration-300"
                style={{
                  padding: "12px", borderRadius: "50%",
                  background: "var(--bg-glass)", border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)", display: "flex", alignItems: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--primary)";
                  e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)";
                  e.currentTarget.style.background = "rgba(99,102,241,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.borderColor = "var(--border-color)";
                  e.currentTarget.style.background = "var(--bg-glass)";
                }}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-5">
            {footerLinks.map((l) => (
              <a
                key={l.name}
                href={l.href}
                style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.target.style.color = "var(--primary)")}
                onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}
              >
                {l.name}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div
            className="w-full flex flex-col sm:flex-row items-center justify-center gap-2 text-sm"
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "24px",
              color: "var(--text-secondary)",
            }}
          >
            <span>&copy; {new Date().getFullYear()} Sri Sai Teja Reddy. All rights reserved.</span>
            <span className="hidden sm:block">|</span>
            <span>Built with Next.js &amp; Framer Motion ✨</span>
          </div>
        </div>
      </div>

      {/* Scroll-to-top */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 p-3 rounded-full text-white z-50 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--accent))",
              boxShadow: "0 0 20px rgba(99,102,241,0.5)",
            }}
            aria-label="Scroll to top"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
