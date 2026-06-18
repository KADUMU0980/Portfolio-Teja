"use client";
import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase } from "lucide-react";

const experienceData = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Moinabad Farmstays",
    date: "React · Next.js · MongoDB",
    location: "Remote",
    details:
      "Built a production-deployed full-stack service booking platform using Next.js, React, MongoDB, and Redux, enabling end-to-end booking management with real-time availability updates. Managed a real-time review and rating system for each property and integrated automated email notifications to keep users up to date. Designed a comprehensive admin panel with controls to store bookings and approve or reject bookings, complemented by advanced search, filtering, and sorting for enhanced discoverability.",
    outcomes:
      "Delivered a complete, production-ready service booking platform — from database design to deployment — demonstrating end-to-end full-stack ownership.",
    tools: ["React.js", "Next.js", "MongoDB", "Redux", "Node.js"],
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Stealify (E-commerce · Freelance)",
    date: "React · Tailwind CSS · Firebase",
    location: "Remote",
    details:
      "Implemented a modern e-commerce platform using React with a component architecture focused on performance and code maintainability. Implemented product browsing, dynamic cart management, and a fully responsive checkout experience. Leveraged React.js for server-side rendering and static generation strategies to optimise page-load speeds and improve SEO.",
    outcomes:
      "Shipped a fully functional e-commerce storefront with server-side optimizations, boosting both user experience and organic discoverability.",
    tools: ["React.js", "Tailwind CSS", "Firebase", "JavaScript"],
  },
  {
    id: 3,
    role: "Full Stack Developer",
    company: "InkWave (Blog Platform · Personal Project)",
    date: "MongoDB · Express · React · Node",
    location: "Remote",
    details:
      "Developed a full-stack blogging platform using the MERN stack, creating engaging, dynamic, and scalable content experiences. Designed a modular frontend architecture and integrated backend for secure post management, skills management, and status tracking, all built for scalability and ease of management.",
    outcomes:
      "Launched a fully operational MERN blog platform with rich content management — demonstrating proficiency across the entire JavaScript ecosystem.",
    tools: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-wrap relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center flex flex-col items-center"
      >
        <span className="section-label" style={{ letterSpacing: "0.25em" }}>My Journey</span>
        <h2 className="font-space font-bold" style={{ fontSize: "clamp(1.75rem,4vw,3rem)", marginTop: "20px" }}>
          Professional{" "}
          <span className="text-gradient">Experience</span>
        </h2>
        <p style={{ color: "var(--text-secondary)", marginTop: "16px", maxWidth: "460px", lineHeight: 1.7 }}>
          The roles and responsibilities that have shaped my technical foundation.
        </p>
      </motion.div>

      <div style={{ maxWidth: "760px", margin: "0 auto", position: "relative", paddingLeft: "48px" }}>
        {/* Timeline line */}
        <div
          style={{
            position: "absolute", left: 0, top: "8px", bottom: "8px", width: "2px",
            background: "linear-gradient(to bottom, var(--primary), var(--accent), transparent)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {experienceData.map((exp, index) => (
            <div key={exp.id} style={{ position: "relative" }}>
              {/* Timeline dot + pulse ring */}
              <div style={{ position: "absolute", left: "-49px", top: "36px", zIndex: 10 }}>
                <span
                  style={{
                    position: "absolute", inset: 0, borderRadius: "50%",
                    background: "rgba(99,102,241,0.3)", animation: "pulse-ring 1.5s ease-out infinite",
                  }}
                />
                <div
                  style={{
                    width: "20px", height: "20px", borderRadius: "50%",
                    background: "var(--primary)", border: "2px solid var(--bg-primary)",
                    boxShadow: "0 0 16px 4px rgba(99,102,241,0.5)", position: "relative",
                  }}
                />
              </div>

              {/* Date chip */}
              <div style={{ marginBottom: "12px", marginLeft: "4px" }}>
                <span
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "6px",
                    padding: "4px 12px", borderRadius: "9999px",
                    border: "1px solid rgba(99,102,241,0.25)", background: "rgba(99,102,241,0.1)",
                    color: "var(--primary)", fontSize: "12px", fontWeight: 700,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                  }}
                >
                  <Briefcase size={11} />
                  {exp.date}
                </span>
              </div>

              {/* Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
                className="glass-card"
                style={{ padding: "32px 36px", position: "relative", overflow: "hidden" }}
              >
                {/* Corner glow */}
                <div
                  style={{
                    position: "absolute", right: "-64px", top: "-64px",
                    width: "192px", height: "192px", borderRadius: "50%",
                    background: "rgba(99,102,241,0.1)", filter: "blur(60px)",
                    transition: "background 0.5s ease", pointerEvents: "none",
                  }}
                />

                {/* Header row */}
                <div
                  className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
                  style={{ marginBottom: "24px" }}
                >
                  <div>
                    <h3
                      className="font-space font-bold"
                      style={{ fontSize: "clamp(1.1rem,2.5vw,1.35rem)", color: "var(--text-primary)", lineHeight: 1.3 }}
                    >
                      {exp.role}
                    </h3>
                    <p style={{ marginTop: "6px", fontWeight: 600, color: "var(--primary)", letterSpacing: "0.03em" }}>
                      {exp.company}
                    </p>
                  </div>

                  {/* Meta badges */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-start" }} className="sm:items-end">
                    <span
                      style={{
                        display: "inline-flex", alignItems: "center", gap: "6px",
                        padding: "6px 12px", borderRadius: "8px",
                        border: "1px solid var(--border-color)", background: "var(--bg-glass)",
                        fontSize: "12px", color: "var(--text-secondary)", letterSpacing: "0.04em",
                      }}
                    >
                      <Calendar size={12} style={{ color: "rgba(99,102,241,0.7)" }} />
                      {exp.date}
                    </span>
                    <span
                      style={{
                        display: "inline-flex", alignItems: "center", gap: "6px",
                        padding: "6px 12px", borderRadius: "8px",
                        border: "1px solid var(--border-color)", background: "var(--bg-glass)",
                        fontSize: "12px", color: "var(--text-secondary)", letterSpacing: "0.04em",
                      }}
                    >
                      <MapPin size={12} style={{ color: "rgba(6,182,212,0.7)" }} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Separator */}
                <div style={{ height: "1px", background: "var(--border-color)", marginBottom: "24px" }} />

                {/* Description */}
                <p
                  style={{ color: "var(--text-secondary)", lineHeight: 1.85, letterSpacing: "0.015em", marginBottom: "24px" }}
                >
                  {exp.details}
                </p>

                {/* Outcome quote */}
                <div
                  style={{
                    borderLeft: "3px solid rgba(99,102,241,0.6)", background: "rgba(99,102,241,0.05)",
                    padding: "16px 20px", borderRadius: "0 8px 8px 0", marginBottom: "24px",
                  }}
                >
                  <p style={{ fontSize: "0.9rem", fontStyle: "italic", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                    &ldquo;{exp.outcomes}&rdquo;
                  </p>
                </div>

                {/* Tool badges */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {exp.tools.map((tool) => (
                    <span key={tool} className="tech-badge">{tool}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Timeline end dot */}
        <div
          style={{
            position: "absolute", left: "-5px", bottom: 0,
            width: "10px", height: "10px", borderRadius: "50%",
            border: "2px solid var(--accent)", background: "var(--bg-primary)",
          }}
        />
      </div>
    </section>
  );
}
