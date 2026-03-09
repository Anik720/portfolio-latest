"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const contactLinks = [
  { icon: "✉️", label: "Email", value: "golam.anik192@gmail.com", href: "mailto:golam.anik192@gmail.com", color: "var(--gold)" },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/golam-anik", href: "https://linkedin.com", color: "#0077b5" },
  { icon: "🐙", label: "GitHub", value: "github.com/golam-anik", href: "https://github.com", color: "#e8c97a" },
  { icon: "🌐", label: "Portfolio", value: "anik.dev", href: "#", color: "var(--cyan)" },
  { icon: "📞", label: "Phone", value: "+880 1798 021 942", href: "tel:+8801798021942", color: "#34d399" },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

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
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.3s",
    cursor: "none",
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      {/* Background glow */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        height: "400px",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 05 — Get In Touch</p>
          <h2 className="section-heading gradient-text">Contact</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
          <p style={{ color: "var(--text-muted)", maxWidth: "480px", margin: "1.5rem auto 0", fontSize: "0.9rem", lineHeight: "1.7" }}>
            Have a project in mind? Looking to hire a senior engineer?
            Let&apos;s create something exceptional together.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "4rem",
          alignItems: "start",
        }}>
          {/* Contact info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "1.4rem",
                fontWeight: "600",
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
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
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
                    borderRadius: "4px",
                    textDecoration: "none",
                    transition: "all 0.3s",
                    color: "var(--text)",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = link.color + "40";
                    el.style.background = link.color + "08";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(201, 168, 76, 0.1)";
                    el.style.background = "rgba(10, 22, 40, 0.5)";
                  }}
                >
                  <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{link.icon}</span>
                  <div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: link.color,
                      letterSpacing: "0.15em",
                    }}>{link.label}</div>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{link.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass"
            style={{ padding: "2.5rem", borderRadius: "8px" }}
          >
            <h3 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "1rem",
              fontWeight: "600",
              color: "var(--gold)",
              marginBottom: "2rem",
              letterSpacing: "0.1em",
            }}>SEND A MESSAGE</h3>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.15em",
                    display: "block",
                    marginBottom: "6px",
                  }}>NAME</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.5)")}
                    onBlur={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.15)")}
                  />
                </div>
                <div>
                  <label style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.15em",
                    display: "block",
                    marginBottom: "6px",
                  }}>EMAIL</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.5)")}
                    onBlur={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.15)")}
                  />
                </div>
              </div>

              <div>
                <label style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  display: "block",
                  marginBottom: "6px",
                }}>SUBJECT</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project inquiry / Job opportunity..."
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.5)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.15)")}
                />
              </div>

              <div>
                <label style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  display: "block",
                  marginBottom: "6px",
                }}>MESSAGE</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                  onFocus={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.5)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(201, 168, 76, 0.15)")}
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: "14px 32px",
                  background: sent ? "#22c55e" : "linear-gradient(135deg, var(--gold), var(--gold-dark))",
                  color: "#020408",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem",
                  fontWeight: "600",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  border: "none",
                  borderRadius: "2px",
                  cursor: "none",
                  transition: "all 0.4s",
                  boxShadow: sent ? "0 8px 32px rgba(34,197,94,0.3)" : "0 8px 32px rgba(201,168,76,0.25)",
                }}
                onMouseEnter={e => !sent && ((e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(201,168,76,0.4)")}
                onMouseLeave={e => !sent && ((e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(201,168,76,0.25)")}
              >
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
