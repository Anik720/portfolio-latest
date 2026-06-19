"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SiCoursera, SiUdemy, SiSalesforce } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { useIsMobile } from "@/hooks/useIsMobile";

const certifications = [
  {
    title: "MuleSoft Certified Developer — Level 1",
    issuer: "MuleSoft / Salesforce",
    Icon: SiSalesforce,
    color: "#00A1E0",
    link: "#",
    year: "2024",
    badge: "Integration",
    description: "Certified in MuleSoft Anypoint Platform, API-led connectivity, and integration architecture.",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    Icon: FaAws,
    color: "#FF9900",
    link: "#",
    year: "2024",
    badge: "Cloud",
    description: "Foundational knowledge of AWS cloud services, infrastructure, security, and pricing models.",
  },
  {
    title: "Python 3 Specialization",
    issuer: "Coursera × University of Michigan",
    Icon: SiCoursera,
    color: "#0056D2",
    link: "#",
    year: "2023",
    badge: "Python",
    description: "Comprehensive Python programming specialization covering data structures, networking, and databases.",
  },
  {
    title: "Node.js: Complete RESTful API Guide",
    issuer: "Udemy",
    Icon: SiUdemy,
    color: "#A435F0",
    link: "#",
    year: "2022",
    badge: "Backend",
    description: "In-depth Node.js course covering Express, MongoDB, authentication, testing, and deployment.",
  },
];

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "120,138,158";
  return `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`;
}

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isMobile = useIsMobile();

  return (
    <section id="certifications" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      {/* Glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "700px", height: "500px",
        background: "radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)",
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
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 05 — Credentials</p>
          <h2 className="section-heading gradient-text-animated">Certifications</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
          gap: "1.5rem",
        }}>
          {certifications.map((cert, i) => {
            const rgb = hexToRgb(cert.color);
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -5 }}
                style={{
                  background: "rgba(10, 22, 40, 0.72)",
                  border: `1px solid rgba(${rgb}, 0.18)`,
                  borderRadius: "10px",
                  padding: "1.8rem",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.4s ease",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `rgba(${rgb}, 0.45)`;
                  el.style.boxShadow = `0 20px 50px rgba(${rgb}, 0.15)`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `rgba(${rgb}, 0.18)`;
                  el.style.boxShadow = "none";
                }}
              >
                {/* Top accent */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                  background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
                }} />

                <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                  {/* Icon */}
                  <div style={{
                    width: "52px", height: "52px", flexShrink: 0,
                    background: `rgba(${rgb}, 0.12)`,
                    border: `1px solid rgba(${rgb}, 0.3)`,
                    borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <cert.Icon size={24} style={{ color: cert.color }} />
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                      <span style={{
                        padding: "2px 8px",
                        background: `rgba(${rgb}, 0.12)`,
                        border: `1px solid rgba(${rgb}, 0.3)`,
                        borderRadius: "20px",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.55rem",
                        color: cert.color,
                        letterSpacing: "0.1em",
                      }}>{cert.badge}</span>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.55rem",
                        color: "var(--text-muted)",
                      }}>{cert.year}</span>
                    </div>

                    <h3 style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      color: "var(--text)",
                      marginBottom: "4px",
                      lineHeight: "1.35",
                    }}>{cert.title}</h3>

                    <p style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: cert.color,
                      letterSpacing: "0.08em",
                      marginBottom: "10px",
                    }}>{cert.issuer}</p>

                    <p style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      lineHeight: "1.6",
                      marginBottom: "1rem",
                    }}>{cert.description}</p>

                    <a
                      href={cert.link}
                      target={cert.link !== "#" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.6rem",
                        color: cert.color,
                        letterSpacing: "0.1em",
                        textDecoration: "none",
                        opacity: 0.8,
                        transition: "opacity 0.2s",
                        cursor: cert.link === "#" ? "default" : "none",
                      }}
                      onMouseEnter={e => { if (cert.link !== "#") (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "0.8"; }}
                    >
                      VIEW CERTIFICATE →
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
