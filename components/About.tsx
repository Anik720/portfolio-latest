"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";

const highlights = [
  { icon: "⚡", label: "Full Stack", desc: "End-to-end development from DB to UI", color: "var(--gold)" },
  { icon: "☁️", label: "Cloud Native", desc: "AWS-first architecture & DevOps", color: "var(--cyan)" },
  { icon: "🤖", label: "AI Platforms", desc: "Multi-tenant agent infrastructure", color: "var(--indigo)" },
  { icon: "🏗️", label: "System Design", desc: "Scalable microservices architecture", color: "var(--violet)" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isMobile = useIsMobile();

  return (
    <section id="about" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      {/* Background glow */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "900px", height: "700px",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 01 — About Me</p>
          <h2 className="section-heading gradient-text-animated">The Developer</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* 2-col layout, stacks on mobile */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1.4fr",
          gap: isMobile ? "2.5rem" : "5rem",
          alignItems: isMobile ? "stretch" : "center",
        }}>

          {/* ── Image side ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
            style={{ position: "relative" }}
          >
            <div style={{
              position: "absolute",
              top: "-20px", left: "-20px", right: "20px", bottom: "20px",
              border: "1px solid rgba(201, 168, 76, 0.2)",
              borderRadius: "4px",
            }} />
            <div style={{
              position: "relative",
              borderRadius: "4px",
              overflow: "hidden",
              aspectRatio: "4/5",
              background: "var(--surface)",
              border: "1px solid rgba(201, 168, 76, 0.1)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
            }}>
              <Image
                src="/anik-2.jpg"
                alt="Golam Kibria Anik"
                fill
                style={{ objectFit: "cover", objectPosition: "center", transition: "transform 0.5s ease" }}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                onMouseEnter={e => ((e.target as HTMLElement).style.transform = "scale(1.04)")}
                onMouseLeave={e => ((e.target as HTMLElement).style.transform = "scale(1)")}
              />
              {/* Bottom fade */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
                background: "linear-gradient(transparent, var(--surface))",
                pointerEvents: "none", zIndex: 1,
              }} />
              {/* Experience badge */}
              <div style={{
                position: "absolute", bottom: "1.5rem", left: "1.5rem", right: "1.5rem",
                padding: "1rem",
                background: "rgba(2, 4, 8, 0.85)",
                backdropFilter: "blur(12px)",
                borderRadius: "4px",
                border: "1px solid rgba(201, 168, 76, 0.2)",
                zIndex: 2,
              }}>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1.8rem", fontWeight: "700",
                  color: "var(--gold)", lineHeight: "1",
                }}>5+ Years</div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem", color: "var(--text-muted)",
                  letterSpacing: "0.15em", marginTop: "4px",
                }}>PROFESSIONAL EXPERIENCE</div>
              </div>
            </div>
            {/* Corner accents */}
            <div style={{ position: "absolute", top: "-20px", left: "-20px", width: "40px", height: "40px", borderTop: "2px solid var(--gold)", borderLeft: "2px solid var(--gold)" }} />
            <div style={{ position: "absolute", bottom: "20px", right: "20px", width: "40px", height: "40px", borderBottom: "2px solid var(--gold)", borderRight: "2px solid var(--gold)" }} />
          </motion.div>

          {/* ── Text side (glass panel) ── */}
          <div style={{
            background: "rgba(10, 22, 40, 0.72)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(201, 168, 76, 0.1)",
            borderRadius: "10px",
            padding: "2rem",
          }}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
            >
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "1.8rem", fontWeight: "600",
                marginBottom: "1.5rem", color: "var(--text)",
              }}>
                Crafting Digital{" "}
                <span className="gradient-text">Experiences</span>
              </h3>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.9", marginBottom: "1.2rem", fontSize: "0.95rem" }}>
                I&apos;m a results-driven Full Stack Engineer with a deep passion for building scalable,
                high-performance systems. With expertise spanning JavaScript/TypeScript ecosystems,
                Python backends, and AWS cloud infrastructure, I architect solutions that handle
                real-world complexity.
              </p>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.9", marginBottom: "2rem", fontSize: "0.95rem" }}>
                Currently at <span style={{ color: "var(--gold)" }}>Graaho Technologies</span>, I lead backend
                architecture for AI agent platforms and construction estimation systems — reducing
                query counts from <span style={{ color: "var(--text)", fontWeight: "600" }}>~220 to ~4</span> through intelligent
                optimization and achieving <span style={{ color: "var(--text)", fontWeight: "600" }}>99.9% API uptime</span>.
              </p>
            </motion.div>

            {/* Highlight cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass"
                  style={{
                    padding: "1.2rem",
                    borderRadius: "6px",
                    transition: "all 0.35s ease",
                    cursor: "default",
                    border: `1px solid ${item.color}22`,
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = item.color + "55";
                    el.style.boxShadow = `0 12px 30px ${item.color}18`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = item.color + "22";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div style={{ fontSize: "1.4rem", marginBottom: "8px" }}>{item.icon}</div>
                  <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "0.85rem", fontWeight: "600",
                    color: item.color, marginBottom: "4px",
                  }}>{item.label}</div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.75rem", color: "var(--text-muted)", lineHeight: "1.5",
                  }}>{item.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Education badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              style={{
                marginTop: "1.5rem",
                padding: "1rem 1.5rem",
                background: "rgba(201, 168, 76, 0.05)",
                border: "1px solid rgba(201, 168, 76, 0.15)",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div style={{
                width: "40px", height: "40px",
                background: "rgba(201, 168, 76, 0.1)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.2rem", flexShrink: 0,
              }}>🎓</div>
              <div>
                <div style={{ fontWeight: "600", fontSize: "0.9rem" }}>North South University</div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem", color: "var(--text-muted)",
                  letterSpacing: "0.1em", marginTop: "3px",
                }}>BSc in CSE · CGPA 3.10 · 2021 · IEEE Published</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
