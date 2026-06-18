"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CheckCircle2, Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function ProjectDetailClient({ project }) {
  return (
    <main
      className="relative min-h-screen"
      style={{ paddingTop: "96px", paddingBottom: "80px", background: "var(--bg-primary)" }}
    >
      {/* Background blobs */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute", width: "600px", height: "600px",
            borderRadius: "50%", filter: "blur(120px)",
            background: project.color, opacity: 0.07,
            top: "-10%", left: "-10%",
          }}
        />
        <div
          style={{
            position: "absolute", width: "400px", height: "400px",
            borderRadius: "50%", filter: "blur(100px)",
            background: "#8B5CF6", opacity: 0.06,
            bottom: "0%", right: "-5%",
          }}
        />
      </div>

      <div
        className="relative z-10"
        style={{ maxWidth: "900px", margin: "0 auto", padding: "0 clamp(16px, 5vw, 48px)" }}
      >
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: "40px" }}
        >
          <Link
            href="/#projects"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              color: "var(--text-secondary)", textDecoration: "none",
              fontSize: "0.875rem", fontWeight: 500,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = project.color)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Hero header */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ marginBottom: "48px" }}
        >
          {/* Accent bar */}
          <div
            style={{
              width: "48px", height: "4px", borderRadius: "9999px",
              background: `linear-gradient(90deg, ${project.color}, #8B5CF6)`,
              marginBottom: "24px",
            }}
          />

          {/* Status + Year badges */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                fontSize: "12px", fontWeight: 700, padding: "4px 12px",
                borderRadius: "9999px", letterSpacing: "0.05em",
                background: `${project.color}20`,
                border: `1px solid ${project.color}40`,
                color: project.color,
              }}
            >
              <span
                style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: project.color, display: "inline-block",
                }}
              />
              {project.status}
            </span>
            <span
              style={{
                fontSize: "12px", fontWeight: 600, padding: "4px 12px",
                borderRadius: "9999px", letterSpacing: "0.05em",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-secondary)",
              }}
            >
              {project.year}
            </span>
            <span
              style={{
                fontSize: "12px", fontWeight: 600, padding: "4px 12px",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-secondary)",
              }}
            >
              {project.role}
            </span>
          </div>

          <h1
            className="font-space font-bold"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              lineHeight: 1.1, letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "12px",
            }}
          >
            {project.name}
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", marginBottom: "32px" }}>
            {project.subtitle}
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "12px 24px", borderRadius: "10px",
                background: `linear-gradient(135deg, ${project.color}, #8B5CF6)`,
                color: "#fff", textDecoration: "none",
                fontSize: "0.9rem", fontWeight: 600,
                boxShadow: `0 0 24px ${project.color}40`,
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 0 40px ${project.color}55`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 0 24px ${project.color}40`; }}
            >
              <ExternalLink size={16} />
              View Live Site
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  padding: "12px 24px", borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.04)",
                  color: "var(--text-primary)", textDecoration: "none",
                  fontSize: "0.9rem", fontWeight: 600,
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${project.color}50`; e.currentTarget.style.background = `${project.color}10`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <FaGithub size={17} />
                View on GitHub
              </a>
            )}
          </div>
        </motion.div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "48px" }} />

        {/* About section */}
        <motion.section custom={1} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: "48px" }}>
          <SectionLabel color={project.color} label="About" />
          <p
            style={{
              fontSize: "1rem", lineHeight: 1.85,
              color: "var(--text-secondary)",
              maxWidth: "720px",
            }}
          >
            {project.longDescription}
          </p>
        </motion.section>

        {/* Tech stack */}
        <motion.section custom={2} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: "48px" }}>
          <SectionLabel color={project.color} label="Tech Stack" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: "13px", fontWeight: 600,
                  padding: "8px 18px", borderRadius: "9999px",
                  background: `${project.color}15`,
                  border: `1px solid ${project.color}35`,
                  color: project.color,
                  letterSpacing: "0.03em",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Key highlights */}
        <motion.section custom={3} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: "48px" }}>
          <SectionLabel color={project.color} label="Key Highlights" />
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
            {project.highlights.map((h, i) => (
              <motion.li
                key={i}
                custom={i * 0.05}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                style={{
                  display: "flex", alignItems: "flex-start", gap: "12px",
                  padding: "16px 20px", borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <CheckCircle2
                  size={18}
                  style={{ color: project.color, flexShrink: 0, marginTop: "2px" }}
                />
                <span style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-secondary)" }}>
                  {h}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Features grid */}
        {project.features && (
          <motion.section custom={4} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: "48px" }}>
            <SectionLabel color={project.color} label="Features" />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "16px",
              }}
            >
              {project.features.map((f, i) => (
                <motion.div
                  key={i}
                  custom={i * 0.05}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  style={{
                    padding: "20px",
                    borderRadius: "14px",
                    background: "rgba(15,23,42,0.8)",
                    border: `1px solid rgba(255,255,255,0.08)`,
                    transition: "border-color 0.2s ease, transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${project.color}40`;
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <Zap size={15} style={{ color: project.color, flexShrink: 0 }} />
                    <h3
                      style={{
                        fontSize: "0.9rem", fontWeight: 700,
                        color: "var(--text-primary)",
                      }}
                    >
                      {f.label}
                    </h3>
                  </div>
                  <p style={{ fontSize: "0.82rem", lineHeight: 1.6, color: "var(--text-secondary)", margin: 0 }}>
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "40px" }} />

        {/* Footer nav */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}
        >
          <Link
            href="/#projects"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              color: "var(--text-secondary)", textDecoration: "none",
              fontSize: "0.875rem", fontWeight: 500,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = project.color)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
          >
            <ArrowLeft size={16} />
            All Projects
          </Link>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              color: project.color, textDecoration: "none",
              fontSize: "0.875rem", fontWeight: 600,
              transition: "opacity 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Visit Live Site
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </main>
  );
}

function SectionLabel({ color, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
      <div
        style={{
          width: "3px", height: "18px", borderRadius: "9999px",
          background: `linear-gradient(180deg, ${color}, #8B5CF6)`,
        }}
      />
      <h2
        style={{
          fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em",
          textTransform: "uppercase", color: color,
        }}
      >
        {label}
      </h2>
    </div>
  );
}
