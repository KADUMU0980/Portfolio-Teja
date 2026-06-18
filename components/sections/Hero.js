"use client";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Mail, ArrowDown, Download, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  { name: "GitHub",   Icon: FaGithub,  url: "https://github.com/KADUMU0980",                              label: "View my GitHub" },
  { name: "LinkedIn", Icon: FaLinkedin, url: "https://www.linkedin.com/in/sri-sai-teja-reddy-b25184343/", label: "Connect on LinkedIn" },
  { name: "Email",    Icon: Mail,       url: "mailto:srisaiteja384@gmail.com",                            label: "Send an email" },
];

const quickInfo = [
  { icon: Mail,       label: "srisaiteja384@gmail.com", href: "mailto:srisaiteja384@gmail.com" },
  { icon: FaGithub,   label: "KADUMU0980",                href: "https://github.com/KADUMU0980" },
  { icon: FaLinkedin, label: "sri-sai-teja-reddy",        href: "https://www.linkedin.com/in/sri-sai-teja-reddy-b25184343/" },
];

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.3 } },
};
const itemV = {
  hidden:   { opacity: 0, y: 24 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: "96px", paddingBottom: "64px" }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          zIndex: -2,
          backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxwYXRoIGQ9Ik02MCAwaC0xVjYwaDFWMHptLTYwIDYwaDYwdi0xSDB2MXoiIGZpbGw9IiM2MzY2RjEiIGZpbGwtb3BhY2l0eT0iMC4wNSIgZmlsbC1ydWxlPSJldmVub2RkIi8+Cjwvc3ZnPg==")`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Radial fade */}
      <div
        className="absolute inset-0"
        style={{ zIndex: -1, background: "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 40%, var(--bg-primary) 100%)" }}
      />

      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />

      <div className="section-wrap relative z-10 w-full text-center flex flex-col items-center">
        <motion.div
          variants={containerV}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto flex flex-col items-center"
          style={{ gap: 0 }}
        >
          {/* Badge */}
          <motion.div variants={itemV} style={{ marginBottom: "28px" }}>
            <span
              className="inline-flex items-center gap-2 font-space font-semibold text-sm uppercase tracking-widest"
              style={{
                padding: "10px 20px", borderRadius: "9999px",
                border: "1px solid rgba(99,102,241,0.3)",
                background: "rgba(99,102,241,0.1)",
                color: "var(--primary)",
                letterSpacing: "0.08em",
              }}
            >
              <Sparkles size={14} className="animate-pulse" />
              Hello, World!
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemV}
            className="font-space font-bold"
            style={{
              fontSize: "clamp(2.5rem,7vw,5.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: "28px",
            }}
          >
            I&apos;m{" "}
            <span className="text-gradient">Sri Sai Teja</span>
            <br />
            <span className="text-gradient">Reddy</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            variants={itemV}
            style={{
              fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
              color: "var(--text-secondary)",
              fontWeight: 500,
              marginBottom: "28px",
              height: "40px",
              letterSpacing: "0.02em",
            }}
          >
            <Typewriter
              options={{
                strings: ["Full Stack Developer", "React Developer", "Next.js Developer", "UI/UX Advocate"],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
                delay: 80,
              }}
            />
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={itemV}
            style={{ width: "96px", height: "2px", borderRadius: "9999px", background: "var(--gradient-1)", marginBottom: "28px" }}
          />

          {/* Description */}
          <motion.p
            variants={itemV}
            style={{
              fontSize: "clamp(0.9rem,1.5vw,1.05rem)",
              color: "var(--text-secondary)",
              maxWidth: "620px",
              lineHeight: 1.85,
              letterSpacing: "0.015em",
              marginBottom: "40px",
            }}
          >
            I craft{" "}
            <strong style={{ color: "var(--text-primary)" }}>responsive</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>dynamic</strong>, and{" "}
            <strong style={{ color: "var(--text-primary)" }}>pixel-perfect</strong>{" "}
            digital experiences. Let&apos;s build something extraordinary together.
          </motion.p>

          {/* Quick info strip */}
          <motion.div variants={itemV} className="info-strip" style={{ marginBottom: "40px" }}>
            {quickInfo.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="info-strip-item">
                <Icon size={15} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <span>{label}</span>
              </a>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            variants={itemV}
            className="flex flex-wrap items-center justify-center"
            style={{ gap: "16px", marginBottom: "48px" }}
          >
            <a
              href="/resume.pdf"
              download="Sri_Sai_Teja_Resume.pdf"
              className="btn-glow"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me →
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemV} className="flex items-center" style={{ gap: "16px" }}>
            <span className="hidden md:block" style={{ width: "64px", height: "1px", background: "var(--border-color)" }} />
            {socialLinks.map(({ name, Icon, url, label }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex items-center gap-2 transition-colors duration-300"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                <span
                  style={{
                    padding: "10px", borderRadius: "50%",
                    background: "var(--bg-glass)", border: "1px solid var(--border-color)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)";
                    e.currentTarget.style.background = "rgba(99,102,241,0.1)";
                    e.currentTarget.style.boxShadow = "0 0 16px rgba(99,102,241,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-color)";
                    e.currentTarget.style.background = "var(--bg-glass)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Icon size={19} />
                </span>
                <span className="hidden md:inline-block text-sm font-medium" style={{ letterSpacing: "0.06em" }}>
                  {name}
                </span>
              </a>
            ))}
            <span className="hidden md:block" style={{ width: "64px", height: "1px", background: "var(--border-color)" }} />
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemV}
            className="stats-row"
            style={{ marginTop: "56px", maxWidth: "640px", width: "100%" }}
          >
            {[
              { value: "5+",  label: "Projects Built"        },
              { value: "10+", label: "Technologies Mastered"  },
              { value: "1",   label: "Internship Completed"   },
              { value: "15+", label: "GitHub Repositories"   },
            ].map((stat) => (
              <div key={stat.label} className="stat-card">
                <span className="stat-value text-gradient tabular-nums">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        style={{ gap: "8px" }}
      >
        <span style={{ fontSize: "10px", color: "var(--text-secondary)", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 500 }}>
          Scroll
        </span>
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            padding: "10px", borderRadius: "50%",
            border: "1px solid var(--border-color)", background: "var(--bg-glass)",
            color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <ArrowDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
}
