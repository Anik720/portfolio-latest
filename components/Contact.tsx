"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";

const contactLinks = [
  { icon: "✉️", label: "Email", value: "golam.anik192@gmail.com", href: "mailto:golam.anik192@gmail.com", colorHex: "#c9a84c" },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/golam-kibria-anik", href: "https://www.linkedin.com/in/golam-kibria-anik", colorHex: "#0077b5" },
  { icon: "🐙", label: "GitHub", value: "github.com/golam-anik", href: "https://github.com/golam-anik", colorHex: "#e8c97a" },
  { icon: "🌐", label: "Portfolio", value: "anik.dev", href: "#", colorHex: "#00d4ff" },
  { icon: "📞", label: "Phone", value: "+880 1798 021 942", href: "tel:+8801798021942", colorHex: "#34d399" },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const isMobile = useIsMobile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(10, 22, 40, 0.8)",
    border: "1px solid rgba(201, 168, 76, 0.15)",
    borderRadius: "4px",
    color: "var(--text)",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.3s, box-shadow 0.3s",
    cursor: "text",
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", bottom: 0, left: "50%",
        transform: "translateX(-50%)",
        width: "600px", height: "400px",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 06 — Get In Touch</p>
          <h2 className="section-heading gradient-text-animated">Contact</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
          <p style={{ color: "var(--text-muted)", maxWidth: "480px", margin: "1.5rem auto 0", fontSize: "0.9rem", lineHeight: "1.7" }}>
            Have a project in mind? Looking to hire a senior engineer?
            Let&apos;s create something exceptional together.
          </p>
        </motion.div>

        {/* 2-col layout, stacks on mobile */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1.4fr",
          gap: isMobile ? "2.5rem" : "4rem",
          alignItems: "start",
        }}>

          {/* ── Contact info ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "1.4rem", fontWeight: "600",
                marginBottom: "1rem",
              }}>
                Let&apos;s Build Something{" "}
                <span className="gradient-text">Remarkable</span>
              </h3>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", fontSize: "0.9rem", marginBottom: "2rem" }}>
                I&apos;m currently open to new opportunities — full-time, freelance, or consulting.
                Whether you need a robust backend, a full-stack solution, or cloud architecture advice,
                I&apos;d love to hear from you.
              </p>
            </motion.div>

            {/* Contact links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  whileHover={{ x: 6 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "0.8rem 1rem",
                    background: "rgba(10, 22, 40, 0.5)",
                    border: "1px solid rgba(201, 168, 76, 0.1)",
                    borderRadius: "6px",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    color: "var(--text)",
                    backdropFilter: "blur(8px)",
                    cursor: link.href === "#" ? "default" : "none",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = link.colorHex + "44";
                    el.style.background = link.colorHex + "0a";
                    el.style.boxShadow = `0 8px 24px ${link.colorHex}14`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(201, 168, 76, 0.1)";
                    el.style.background = "rgba(10, 22, 40, 0.5)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{link.icon}</span>
                  <div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem", color: link.colorHex,
                      letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "2px",
                    }}>{link.label}</div>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{link.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── Contact form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass"
            style={{
              padding: "2.5rem",
              borderRadius: "8px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top shimmer */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.5), rgba(99,102,241,0.3), transparent)",
            }} />

            <h3 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "1rem", fontWeight: "600",
              color: "var(--gold)", marginBottom: "2rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
            }}>Send a Message</h3>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6rem", color: "var(--text-muted)",
                    letterSpacing: "0.15em", textTransform: "uppercase",
                    display: "block", marginBottom: "6px",
                  }}>Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = "rgba(201,168,76,0.55)"; e.target.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.08)"; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(201,168,76,0.15)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
                <div>
                  <label style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6rem", color: "var(--text-muted)",
                    letterSpacing: "0.15em", textTransform: "uppercase",
                    display: "block", marginBottom: "6px",
                  }}>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = "rgba(201,168,76,0.55)"; e.target.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.08)"; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(201,168,76,0.15)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
              </div>

              <div>
                <label style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem", color: "var(--text-muted)",
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  display: "block", marginBottom: "6px",
                }}>Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project inquiry / Job opportunity..."
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = "rgba(201,168,76,0.55)"; e.target.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.08)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(201,168,76,0.15)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <div>
                <label style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem", color: "var(--text-muted)",
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  display: "block", marginBottom: "6px",
                }}>Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                  onFocus={e => { e.target.style.borderColor = "rgba(201,168,76,0.55)"; e.target.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.08)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(201,168,76,0.15)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: "14px 32px",
                  background: sent ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg, var(--gold), var(--gold-dark))",
                  color: "#020408",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem", fontWeight: "600",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  border: "none", borderRadius: "2px",
                  cursor: "none", transition: "all 0.4s",
                  boxShadow: sent ? "0 8px 32px rgba(34,197,94,0.3)" : "0 8px 32px rgba(201,168,76,0.25)",
                }}
              >
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
