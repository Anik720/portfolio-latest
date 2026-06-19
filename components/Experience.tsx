"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { TechBadge } from "@/lib/techIcons";

const experiences = [
  {
    title: "Senior Full Stack Engineer / AI Platform Developer",
    company: "Graaho Technologies",
    location: "Dhaka, Bangladesh",
    period: "Dec 2024 – Present",
    type: "Full-time",
    current: true,
    color: "var(--gold)",
    colorHex: "#c9a84c",
    highlights: [
      "Architected multi-tenant SaaS backend with Django REST Framework and hierarchical RBAC (superadmin → admin → user)",
      "Designed scalable APIs for AI agent templates enabling deployment across Facebook, WhatsApp & Web",
      "Eliminated N+1 bottlenecks — reduced DB queries from ~220 to ~4 via queryset annotations & prefetch optimization",
      "Integrated AWS Cognito JWT, Secrets Manager, Route53 subdomain routing & Dockerized ECS deployment (99.9% uptime)",
      "Engineered Stripe billing system (prepaid/postpaid/trial) with lifecycle management, webhook handling & invoice PDF generation",
      "Built token-based usage tracking & wallet system for AI resource consumption with real-time ML inference deductions",
      "Integrated Celery async task queues for background billing jobs, decoupling events from request cycles",
      "Developed construction estimation platform with PostgreSQL RBAC & automated Excel reports (−35% workflow time)",
      "Built email campaign system with AWS SES analytics achieving 94.9% delivery rates",
    ],
    tags: ["Django REST", "PostgreSQL", "AWS ECS", "Docker", "Cognito", "Stripe", "Redis", "Celery"],
  },
  {
    title: "Software Developer",
    company: "Incepta Solutions",
    location: "Dhaka, Bangladesh",
    period: "Sep 2024 – Nov 2024",
    type: "Full-time",
    current: false,
    color: "var(--violet)",
    colorHex: "#8b5cf6",
    highlights: [
      "Developed PRNA administrative platform using Java, JSP, Servlet & SQL (−20% processing time)",
      "Optimized MuleSoft integration workflows, improving system throughput by 15%",
      "Implemented Zoho CRM automation for college management (+25% operational efficiency)",
      "Conducted Google Lighthouse audits, improving SEO & accessibility scores by 30%",
    ],
    tags: ["Java", "MuleSoft", "Zoho CRM", "JSP", "SQL"],
  },
  {
    title: "Software Engineer",
    company: "Arogga",
    location: "Dhaka, Bangladesh",
    period: "Jan 2024 – Aug 2024",
    type: "Full-time",
    current: false,
    color: "var(--cyan)",
    colorHex: "#00d4ff",
    highlights: [
      "Enhanced healthcare platform frontend with Next.js, reducing page load time by 40%",
      "Resolved 50+ production issues maintaining 99.9% system uptime",
      "Built responsive UI components with React & Tailwind CSS (+15% user satisfaction)",
      "Reduced technical debt by 25% through comprehensive refactoring",
    ],
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
  },
  {
    title: "Full Stack Developer (MERN)",
    company: "Techzu",
    location: "Singapore (Remote)",
    period: "Jun 2022 – Dec 2023",
    type: "Remote",
    current: false,
    color: "#34d399",
    colorHex: "#34d399",
    highlights: [
      "Developed CARATELL livestream commerce with Twilio Video, Chat & Sync (+30% engagement)",
      "Built complete order management system with automated PDF invoice generation",
      "Led VSB platform development for event-based group management",
      "Optimized APIs through caching & query optimization (−25% response time)",
    ],
    tags: ["MERN Stack", "Twilio", "Node.js", "MongoDB", "React"],
  },
  {
    title: "Backend Developer (Node.js)",
    company: "Singularity Limited",
    location: "Dhaka, Bangladesh",
    period: "Dec 2021 – May 2022",
    type: "Full-time",
    current: false,
    color: "#fb923c",
    colorHex: "#fb923c",
    highlights: [
      "Designed bug reporting platform with Node.js, Express & MongoDB (+40% tracking efficiency)",
      "Built donation platform with PayPal & SSLCommerz processing $50K+ for cancer patients",
      "Optimized MongoDB queries using indexing & aggregation pipelines (−30% query time)",
    ],
    tags: ["Node.js", "Express", "MongoDB", "PayPal API", "SSLCommerz"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section
      id="experience"
      ref={ref}
      style={{ padding: "clamp(4rem, 10vw, 8rem) clamp(1rem, 5vw, 3rem)", position: "relative", zIndex: 2 }}
    >
      {/* Background accent */}
      <div style={{
        position: "absolute",
        top: "30%",
        right: 0,
        width: "600px",
        height: "600px",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.03) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
          style={{ textAlign: "center", marginBottom: "clamp(3rem, 6vw, 5rem)" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 03 — Work History</p>
          <h2 className="section-heading gradient-text-animated">Experience</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.6, delay: 0.3 }}
            style={{
              position: "absolute",
              left: "clamp(12px, 3vw, 20px)",
              top: 0,
              bottom: 0,
              width: "1px",
              background: "linear-gradient(180deg, var(--gold) 0%, rgba(201,168,76,0.15) 100%)",
              transformOrigin: "top",
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 + 0.3 }}
              style={{ paddingLeft: "clamp(44px, 8vw, 64px)", marginBottom: "1.8rem", position: "relative" }}
            >
              {/* Timeline dot */}
              <div style={{
                position: "absolute",
                left: "clamp(4px, 1.5vw, 12px)",
                top: "20px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: exp.colorHex,
                border: "2px solid var(--bg)",
                boxShadow: `0 0 16px ${exp.colorHex}88, 0 0 30px ${exp.colorHex}33`,
                zIndex: 2,
              }}>
                {exp.current && (
                  <div style={{
                    position: "absolute",
                    inset: "-5px",
                    border: `1.5px solid ${exp.colorHex}88`,
                    borderRadius: "50%",
                    animation: "pulse-ring 2s ease-out infinite",
                  }} />
                )}
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -3 }}
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  padding: "1.6rem",
                  borderRadius: "10px",
                  background: "rgba(10, 22, 40, 0.75)",
                  border: `1px solid ${exp.colorHex}28`,
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  cursor: "pointer",
                  transition: "all 0.35s ease",
                  borderLeft: `3px solid ${exp.colorHex}66`,
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = exp.colorHex + "44";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${exp.colorHex}18`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = exp.colorHex + "28";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Top shimmer */}
                <div style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: "1px",
                  background: `linear-gradient(90deg, transparent, ${exp.colorHex}55, transparent)`,
                }} />

                {/* Header row */}
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.8rem", marginBottom: "0.7rem" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "clamp(0.85rem, 2vw, 1rem)",
                      fontWeight: "600",
                      color: "var(--text)",
                      marginBottom: "5px",
                      lineHeight: "1.3",
                    }}>{exp.title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <span style={{ color: exp.colorHex, fontWeight: "600", fontSize: "0.88rem" }}>{exp.company}</span>
                      <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "var(--text-muted)", flexShrink: 0 }} />
                      <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{exp.location}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      color: "var(--text-muted)",
                      letterSpacing: "0.08em",
                      marginBottom: "5px",
                    }}>{exp.period}</div>
                    <div style={{
                      padding: "3px 10px",
                      background: exp.current ? `${exp.colorHex}18` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${exp.current ? exp.colorHex + "44" : "rgba(255,255,255,0.08)"}`,
                      borderRadius: "20px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.58rem",
                      color: exp.current ? exp.colorHex : "var(--text-muted)",
                      letterSpacing: "0.08em",
                      display: "inline-block",
                    }}>
                      {exp.current ? "● CURRENT" : exp.type.toUpperCase()}
                    </div>
                  </div>
                </div>

                {/* Expandable content */}
                <AnimatePresence initial={false}>
                  {expanded === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <ul style={{ marginBottom: "1rem", paddingLeft: "0", listStyle: "none", marginTop: "0.8rem" }}>
                        {exp.highlights.map((h, hi) => (
                          <li key={hi} style={{
                            fontSize: "0.8rem",
                            color: "var(--text-muted)",
                            lineHeight: "1.75",
                            paddingLeft: "18px",
                            position: "relative",
                            marginBottom: "5px",
                          }}>
                            <span style={{
                              position: "absolute",
                              left: 0,
                              top: "10px",
                              width: "7px",
                              height: "1px",
                              background: exp.colorHex,
                            }} />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {exp.tags.map(tag => (
                          <TechBadge key={tag} name={tag} iconSize={10} style={{ borderRadius: "12px" }} />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expand toggle */}
                <div style={{
                  marginTop: "0.6rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  color: exp.colorHex,
                  opacity: 0.7,
                }}>
                  <motion.span
                    animate={{ rotate: expanded === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >▼</motion.span>
                  {expanded === i ? "Collapse" : "View details"}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
