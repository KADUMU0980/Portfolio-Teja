"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import { projects as staticProjects } from "@/data/projects";

const filters = ["All", "React.js", "Next.js", "MongoDB", "Full Stack", "JavaScript"];

// Icon map for tech-stack icons on fallback thumbnails
const techIcons = {
  "React.js":   "⚛️",
  "Next.js":    "▲",
  "MongoDB":    "🍃",
  "Node.js":    "🟢",
  "JavaScript": "𝐉𝐒",
  "REST API":   "🔗",
};

function LiveDot() {
  return <span className="live-dot" aria-label="Live site" />;
}

function ProjectThumbnail({ project }) {
  const [iframeError, setIframeError] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const Fallback = () => (
    <div
      style={{
        height: "100%", width: "100%", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: "16px",
        background: `linear-gradient(135deg, ${project.color}20, #0F172A 70%)`,
        position: "relative" 
      }}
    >
      {/* Project initial circle */}
      <div
        style={{
          width: "64px", height: "64px", borderRadius: "18px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.6rem", fontWeight: 800,
          background: `${project.color}25`,
          border: `2px solid ${project.color}40`,
          color: project.color,
          boxShadow: `0 0 20px ${project.color}30`,
        }}
      >
        {project.name.charAt(0)}
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{project.name}</p>
        {project.subtitle && (
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{project.subtitle}</p>
        )}
      </div>
      {/* Tech pills at bottom */}
      {/* <div style={{ position: "absolute", bottom: "12px", left: 0, right: 0, display: "flex", justifyContent: "center", gap: "6px", flexWrap: "wrap", padding: "0 12px" }}>
        {project.tech?.slice(0, 3).map((t) => (
          <span
            key={t}
            style={{
              fontSize: "10px", padding: "2px 8px", borderRadius: "9999px",
              background: `${project.color}20`, border: `1px solid ${project.color}35`,
              color: project.color, fontWeight: 600,
            }}
          >
            {techIcons[t] || ""} {t}
          </span>
        ))}
      </div> */}
    </div>
  );

  return (
    <>
      {/* Always show fallback — iframes are blocked by most deployed sites (X-Frame-Options) */}
      <Fallback />
    </>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.08, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col overflow-hidden"
      style={{
        borderRadius: "20px",
        border: `1px solid ${hovered ? `${project.color}45` : "rgba(255,255,255,0.08)"}`,
        background: "rgba(15,23,42,0.92)",
        boxShadow: hovered
          ? `0 0 40px ${project.color}22, 0 12px 32px rgba(0,0,0,0.5)`
          : "0 2px 12px rgba(0,0,0,0.4)",
        transform: hovered ? "translateY(-6px) scale(1.015)" : "translateY(0) scale(1)",
        transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s ease, border-color 0.25s ease",
        cursor: "pointer",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: "3px", width: "100%", flexShrink: 0,
          background: `linear-gradient(90deg, ${project.color}, #8B5CF6)`,
        }}
      />

      {/* Thumbnail area */}
      <div style={{ position: "relative", height: "180px", overflow: "hidden", background: "#0F172A", flexShrink: 0 }}>
        <ProjectThumbnail project={project} />
        {/* Hover shimmer overlay */}
        {hovered && (
          <div
            style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: `linear-gradient(180deg, transparent 60%, ${project.color}12 100%)`,
            }}
          />
        )}
      </div>

      {/* Card body */}
      <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: "0", padding: "24px" }}>

        {/* Title row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
          <div>
            <h3
              style={{
                fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.3,
                color: hovered ? project.color : "var(--text-primary)",
                transition: "color 0.2s ease",
              }}
            >
              {project.name}
            </h3>
            {project.subtitle && (
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                {project.subtitle}
              </p>
            )}
          </div>
          <LiveDot />
        </div>

        {/* Thin rule under title */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", marginBottom: "14px", flexShrink: 0 }} />

        {/* Description */}
        <p
          style={{
            fontSize: "0.85rem", lineHeight: 1.7,
            color: "var(--text-secondary)",
            display: "-webkit-box", WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical", overflow: "hidden",
            marginBottom: "16px",
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "16px" }}>
          {project.tech?.slice(0, 4).map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: "11px", fontWeight: 600,
                padding: "3px 10px", borderRadius: "9999px",
                background: `${project.color}18`,
                border: `1px solid ${project.color}38`,
                color: project.color,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div
          style={{
            display: "flex", alignItems: "center", gap: "8px",
            paddingTop: "16px", marginTop: "auto",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* View Details — primary */}
          <Link
            href={`/projects/${project.id}`}
            style={{
              flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
              padding: "10px 14px", borderRadius: "10px", fontSize: "0.85rem", fontWeight: 600,
              background: `${project.color}18`,
              border: `1px solid ${project.color}35`,
              color: project.color, textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = `${project.color}30`; e.currentTarget.style.transform = "scale(1.02)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = `${project.color}18`; e.currentTarget.style.transform = "scale(1)"; }}
          >
            Details
            <ArrowRight size={13} />
          </Link>

          {/* Live site icon */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} live site`}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "10px 12px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "var(--text-secondary)", textDecoration: "none",
              transition: "all 0.2s ease",
              minHeight: "44px", minWidth: "44px",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = `${project.color}15`; e.currentTarget.style.borderColor = `${project.color}50`; e.currentTarget.style.color = project.color; e.currentTarget.style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.transform = "scale(1)"; }}
          >
            <ExternalLink size={16} />
          </a>

          {/* GitHub icon */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} on GitHub`}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "10px 12px", borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-secondary)", textDecoration: "none",
                transition: "all 0.2s ease",
                minHeight: "44px", minWidth: "44px",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(99,102,241,0.12)"; e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              <FaGithub size={17} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ initialProjects }) {
  const source = initialProjects?.length > 0 ? initialProjects : staticProjects;
  const [activeFilter, setActiveFilter] = useState("All");

  const normalise = (p) => ({
    id:          p._id || p.id,
    name:        p.title || p.name,
    subtitle:    p.subtitle || "",
    url:         p.liveLink || p.url || "#",
    github:      p.githubLink || p.github,
    description: p.description,
    tech:        p.technologies || p.tech || [],
    color:       p.color || "#6366F1",
    featured:    p.featured || false,
  });

  const filtered = source
    .map(normalise)
    .filter((p) => {
      if (activeFilter === "All") return true;
      if (activeFilter === "Full Stack") return p.tech.includes("MongoDB") || p.tech.includes("Node.js");
      return p.tech.includes(activeFilter);
    });

  return (
    <section id="projects" className="section-wrap relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center flex flex-col items-center"
      >
        <span className="section-label">My Work</span>
        <h2 className="font-space font-bold" style={{ fontSize: "clamp(1.75rem,4vw,3rem)", marginTop: "16px" }}>
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p style={{ color: "var(--text-secondary)", marginTop: "16px", maxWidth: "480px" }}>
          Crafted with modern web technologies — each card links to the live deployed site.
        </p>
      </motion.div>

      {/* Filter pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              padding: "8px 20px", borderRadius: "9999px", fontSize: "0.875rem",
              fontWeight: 500, cursor: "pointer", minHeight: "40px",
              transition: "all 0.2s ease",
              background: activeFilter === f ? "var(--primary)" : "var(--bg-glass)",
              border: `1px solid ${activeFilter === f ? "var(--primary)" : "var(--border-color)"}`,
              color: activeFilter === f ? "#fff" : "var(--text-secondary)",
              boxShadow: activeFilter === f ? "0 0 20px rgba(99,102,241,0.4)" : "none",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <motion.div layout className="auto-grid mb-3">
        <AnimatePresence>
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-center py-20" style={{ color: "var(--text-secondary)" }}>
          No projects found for this filter.
        </p>
      )}
    </section>
  );
}
