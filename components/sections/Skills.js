"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiHtml5, SiFramer,
  SiNodedotjs, SiExpress, SiPython,
  SiMongodb, SiMysql, SiPostgresql,
  SiGit, SiGithub, SiVercel, SiFigma, SiPostman, SiCss,
} from "react-icons/si";

const tabs = [
  { id: "frontend", label: "Frontend" },
  { id: "backend",  label: "Backend"  },
  { id: "database", label: "Database" },
  { id: "tools",    label: "Tools"    },
];

const skillsData = {
  frontend: [
    { name: "React.js",      level: 90, icon: SiReact,       color: "#61DAFB" },
    { name: "Next.js",       level: 85, icon: SiNextdotjs,   color: "#FFFFFF" },
    { name: "JavaScript",    level: 95, icon: SiJavascript,  color: "#F7DF1E" },
    { name: "Tailwind CSS",  level: 90, icon: SiTailwindcss, color: "#06B6D4" },
    { name: "HTML5",         level: 95, icon: SiHtml5,       color: "#E34F26" },
    { name: "CSS3",          level: 90, icon: SiCss,         color: "#1572B6" },
    { name: "Framer Motion", level: 80, icon: SiFramer,      color: "#0055FF" },
  ],
  backend: [
    { name: "Node.js",    level: 80, icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", level: 85, icon: SiExpress,   color: "#FFFFFF" },
    { name: "Python",     level: 75, icon: SiPython,    color: "#3776AB" },
  ],
  database: [
    { name: "MongoDB",    level: 85, icon: SiMongodb,    color: "#47A248" },
    { name: "MySQL",      level: 75, icon: SiMysql,      color: "#4479A1" },
    { name: "PostgreSQL", level: 70, icon: SiPostgresql, color: "#336791" },
  ],
  tools: [
    { name: "Git",     level: 90, icon: SiGit,     color: "#F05032" },
    { name: "GitHub",  level: 90, icon: SiGithub,  color: "#FFFFFF"  },
    { name: "Vercel",  level: 85, icon: SiVercel,  color: "#FFFFFF"  },
    { name: "Postman", level: 80, icon: SiPostman, color: "#FF6C37"  },
    { name: "Figma",   level: 75, icon: SiFigma,   color: "#F24E1E"  },
  ],
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");

  return (
    <section id="skills" className="section-wrap relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center flex flex-col items-center"
      >
        <span className="section-label">Technical Arsenal</span>
        <h2 className="font-space font-bold" style={{ fontSize: "clamp(1.75rem,4vw,3rem)", marginTop: "16px" }}>
          My <span className="text-gradient">Skills</span>
        </h2>
      </motion.div>

      <div style={{ maxWidth: "860px", margin: "0 auto" }}>
        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative text-sm font-medium cursor-pointer transition-colors"
              style={{
                padding: "10px 24px", borderRadius: "9999px",
                color: activeTab === tab.id ? "#fff" : "var(--text-secondary)",
                background: activeTab === tab.id ? "transparent" : "transparent",
                border: "none",
                minHeight: "44px",
              }}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 -z-10"
                  style={{
                    borderRadius: "9999px",
                    background: "linear-gradient(135deg, var(--primary), var(--accent))",
                    boxShadow: "0 0 20px rgba(99,102,241,0.5)",
                  }}
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div style={{ minHeight: "380px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {skillsData[activeTab].map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.07, duration: 0.4 }}
                    className="glass-card"
                    style={{ padding: "20px 24px" }}
                  >
                    <div className="flex items-center gap-5">
                      <div
                        style={{
                          width: "48px", height: "48px", borderRadius: "12px",
                          background: "var(--bg-primary)", border: "1px solid var(--border-color)",
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                        }}
                      >
                        <Icon size={24} style={{ color: skill.color }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="flex justify-between items-center mb-2">
                          <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{skill.name}</span>
                          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginLeft: "8px" }}>{skill.level}%</span>
                        </div>
                        <div className="progress-bar">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.4, delay: index * 0.07 + 0.2, ease: "easeOut" }}
                            className="progress-fill"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
