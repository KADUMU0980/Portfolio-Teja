"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code2, Layers, Briefcase } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const stats = [
  { label: "Projects", value: 4, suffix: "+", icon: Code2 },
  { label: "Technologies", value: 10, suffix: "+", icon: Layers },
  { label: "Internship", value: 1, suffix: "", icon: Briefcase },
  { label: "GitHub Repos", value: 15, suffix: "+", icon: FaGithub },
];

function Counter({ from = 0, to, duration = 2, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, from, to, duration]);

  return (
    <span ref={ref} className="stat-value text-gradient tabular-nums">
      {count}{suffix}
    </span>
  );
}

const fadeSlideUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

export default function About() {
  return (
    <section id="about" className="section-wrap relative">
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeSlideUp}
        style={{ marginBottom: "48px" }}
      >
        <span className="section-label">About Me</span>
        <h2 className="font-space font-bold" style={{ fontSize: "clamp(1.75rem,4vw,3rem)", marginTop: "16px" }}>
          Code, Design, and{" "}
          <span className="text-gradient">Innovation.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Avatar column */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
            style={{ width: "280px", height: "280px" }}
          >
            {/* Spinning gradient ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                padding: "3px",
                background: "linear-gradient(135deg,#6366F1,#06B6D4,#8B5CF6)",
                animation: "spin 8s linear infinite",
                borderRadius: "9999px",
              }}
            >
              <div className="w-full h-full rounded-full" style={{ background: "var(--bg-primary)" }} />
            </div>

            {/* Initials */}
            <div
              className="absolute flex flex-col items-center justify-center rounded-full"
              style={{
                inset: "6px",
                background: "linear-gradient(135deg, #0f172a, #1e293b)",
              }}
            >
              <span className="font-space font-bold text-gradient" style={{ fontSize: "clamp(2rem,5vw,2.8rem)" }}>
                SST
              </span>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                Developer
              </span>
            </div>

            {/* Floating badge 1 */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card absolute flex items-center gap-2 text-sm"
              style={{ padding: "10px 14px", borderRadius: "12px", right: "-28px", top: "28px" }}
            >
              <span style={{ fontSize: "18px" }}>🚀</span>
              <span style={{ fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap" }}>Fast &amp; Scalable</span>
            </motion.div>

            {/* Floating badge 2 */}
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="glass-card absolute flex items-center gap-2 text-sm"
              style={{ padding: "10px 14px", borderRadius: "12px", left: "-28px", bottom: "28px" }}
            >
              <span style={{ fontSize: "18px" }}>✨</span>
              <span style={{ fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap" }}>Pixel Perfect</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Text + stats column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "40px" }}
          >
            <p style={{ marginBottom: "16px" }}>
              I am a{" "}
              <strong style={{ color: "var(--text-primary)" }}>B.Sc Computer Science</strong>{" "}
              student at <strong style={{ color: "var(--text-primary)" }}>BITS Institute</strong> and a{" "}
              <strong style={{ color: "var(--text-primary)" }}>Full Stack Developer</strong> from{" "}
              <strong style={{ color: "var(--text-primary)" }}>Telangana, India</strong>.
              I specialise in building exceptional digital experiences that are accessible, responsive, and visually stunning.
            </p>
            <p>
              With strong proficiency in the MERN stack and Next.js, I have built scalable platforms covering
              e-commerce, task management, blogging, and service bookings. I continuously sharpen my skills in{" "}
              <strong style={{ color: "var(--primary)" }}>Linear Algebra</strong>,{" "}
              <strong style={{ color: "var(--primary)" }}>Data Structures &amp; Algorithms</strong>, and{" "}
              <strong style={{ color: "var(--primary)" }}>Machine Learning</strong> to build smarter products.
            </p>
          </motion.div>

          {/* Animated stat cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="glass-card flex flex-col items-center text-center"
                  style={{ padding: "24px 16px" }}
                >
                  <div
                    style={{
                      padding: "10px", background: "rgba(99,102,241,0.1)",
                      borderRadius: "10px", marginBottom: "12px", color: "var(--primary)",
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <Counter to={stat.value} suffix={stat.suffix} />
                  <span
                    style={{
                      fontSize: "11px", color: "var(--text-secondary)",
                      marginTop: "6px", textTransform: "uppercase",
                      letterSpacing: "0.1em", fontWeight: 600,
                    }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
