"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import { Mail, MapPin, Loader2, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const schema = z.object({
  name:    z.string().min(2, "Name is required"),
  email:   z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const contactInfo = [
  {
    icon: Mail, label: "Email Me At",
    value: "srisaiteja384@gmail.com",
    href: "mailto:srisaiteja384@gmail.com",
    color: "var(--primary)",
    bg: "rgba(99,102,241,0.1)", border: "rgba(99,102,241,0.2)",
  },
  {
    icon: FaGithub, label: "GitHub",
    value: "KADUMU0980",
    href: "https://github.com/KADUMU0980",
    color: "var(--text-primary)",
    bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.1)",
  },
  {
    icon: FaLinkedin, label: "LinkedIn",
    value: "sri-sai-teja-reddy",
    href: "https://www.linkedin.com/in/sri-sai-teja-reddy-b25184343/",
    color: "#0A66C2",
    bg: "rgba(10,102,194,0.1)", border: "rgba(10,102,194,0.2)",
  },
  {
    icon: MapPin, label: "Location",
    value: "Telangana, India",
    href: null,
    color: "var(--accent)",
    bg: "rgba(6,182,212,0.1)", border: "rgba(6,182,212,0.2)",
  },
];

const inputStyle = (hasError) => ({
  width: "100%", padding: "16px 20px", borderRadius: "12px",
  background: "rgba(3,7,18,0.5)", outline: "none",
  fontFamily: "var(--font-inter)", fontSize: "0.95rem",
  color: "var(--text-primary)",
  border: `1px solid ${hasError ? "#EF4444" : "var(--border-color)"}`,
  transition: "border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
});

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success("Message sent! I'll get back to you soon.");
        reset();
      } else {
        toast.error("Failed to send. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-wrap relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center flex flex-col items-center"
      >
        <span className="section-label">Get In Touch</span>
        <h2 className="font-space font-bold" style={{ fontSize: "clamp(1.75rem,4vw,3rem)", marginTop: "16px" }}>
          Let&apos;s <span className="text-gradient">Connect</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Info column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="glass-card" style={{ padding: "36px", height: "100%", position: "relative", overflow: "hidden" }}>
            {/* Glow */}
            <div
              style={{
                position: "absolute", top: 0, right: 0, width: "256px", height: "256px",
                background: "rgba(99,102,241,0.1)", filter: "blur(80px)",
                borderRadius: "50%", transform: "translate(33%, -50%)", pointerEvents: "none",
              }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <h3 className="font-space font-bold" style={{ fontSize: "1.4rem", color: "var(--text-primary)", marginBottom: "12px" }}>
                Contact Information
              </h3>
              <p style={{ color: "var(--text-secondary)", marginBottom: "32px", lineHeight: 1.7 }}>
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {contactInfo.map(({ icon: Icon, label, value, href, color, bg, border }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div
                      style={{
                        width: "44px", height: "44px", borderRadius: "50%", flexShrink: 0,
                        background: bg, border: `1px solid ${border}`,
                        display: "flex", alignItems: "center", justifyContent: "center", color,
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 500 }}>{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          style={{ fontWeight: 700, color: "var(--text-primary)", textDecoration: "none", transition: "color 0.2s ease" }}
                          onMouseEnter={(e) => (e.target.style.color = "var(--primary)")}
                          onMouseLeave={(e) => (e.target.style.color = "var(--text-primary)")}
                        >
                          {value}
                        </a>
                      ) : (
                        <p style={{ fontWeight: 700, color: "var(--text-primary)" }}>{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: "32px", display: "inline-flex", alignItems: "center", gap: "8px",
                  padding: "8px 16px", borderRadius: "9999px",
                  background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)",
                  color: "#22C55E", fontSize: "0.875rem", fontWeight: 600,
                }}
              >
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22C55E", animation: "pulse-ring 1.5s ease-out infinite" }} />
                Open to Opportunities
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="glass-card" style={{ padding: "36px" }}>
            <h3 className="font-space font-bold" style={{ fontSize: "1.5rem", color: "var(--text-primary)", marginBottom: "28px" }}>
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" style={{ display: "block", fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "8px" }}>
                    Your Name
                  </label>
                  <input
                    {...register("name")}
                    id="name" type="text"
                    style={inputStyle(!!errors.name)}
                    placeholder="John Doe"
                    onFocus={(e) => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)"; }}
                    onBlur={(e) => { e.target.style.borderColor = errors.name ? "#EF4444" : "var(--border-color)"; e.target.style.boxShadow = "none"; }}
                  />
                  {errors.name && <p style={{ color: "#EF4444", fontSize: "0.78rem", marginTop: "6px" }}>{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" style={{ display: "block", fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "8px" }}>
                    Your Email
                  </label>
                  <input
                    {...register("email")}
                    id="email" type="email"
                    style={inputStyle(!!errors.email)}
                    placeholder="john@example.com"
                    onFocus={(e) => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)"; }}
                    onBlur={(e) => { e.target.style.borderColor = errors.email ? "#EF4444" : "var(--border-color)"; e.target.style.boxShadow = "none"; }}
                  />
                  {errors.email && <p style={{ color: "#EF4444", fontSize: "0.78rem", marginTop: "6px" }}>{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" style={{ display: "block", fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Subject
                </label>
                <input
                  {...register("subject")}
                  id="subject" type="text"
                  style={inputStyle(!!errors.subject)}
                  placeholder="Job Opportunity / Project Idea"
                  onFocus={(e) => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.subject ? "#EF4444" : "var(--border-color)"; e.target.style.boxShadow = "none"; }}
                />
                {errors.subject && <p style={{ color: "#EF4444", fontSize: "0.78rem", marginTop: "6px" }}>{errors.subject.message}</p>}
              </div>

              <div>
                <label htmlFor="message" style={{ display: "block", fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Message
                </label>
                <textarea
                  {...register("message")}
                  id="message" rows={5}
                  style={{ ...inputStyle(!!errors.message), resize: "none" }}
                  placeholder="Hello Sri Sai Teja, I would like to discuss..."
                  onFocus={(e) => { e.target.style.borderColor = "var(--primary)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.message ? "#EF4444" : "var(--border-color)"; e.target.style.boxShadow = "none"; }}
                />
                {errors.message && <p style={{ color: "#EF4444", fontSize: "0.78rem", marginTop: "6px" }}>{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-glow"
                style={{ width: "100%", padding: "16px", fontSize: "1rem", justifyContent: "center" }}
              >
                {isSubmitting ? (
                  <><Loader2 className="animate-spin" size={20} /> Sending...</>
                ) : (
                  <><Send size={20} /> Send Message</>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
