"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    title: "Senior Full Stack Engineer / AI Platform Developer",
    company: "Graaho Technologies",
    location: "Dhaka, Bangladesh",
    period: "Dec 2024 – Present",
    type: "Full-time",
    current: true,
    color: "var(--gold)",
    highlights: [
      "Architected multi-tenant backend using Django REST Framework with hierarchical RBAC (superadmin → admin → user)",
      "Designed scalable APIs for AI agent templates enabling deployment across Facebook, WhatsApp & Web",
      "Eliminated N+1 bottlenecks, reducing DB queries from ~220 to ~4 via queryset annotations",
      "Integrated AWS Cognito JWT, Secrets Manager, Route53 subdomain routing & Dockerized ECS deployment",
      "Engineered construction estimation platform with PostgreSQL RBAC & automated Excel reports (−35% workflow time)",
      "Built email campaign system with AWS SES analytics achieving 94.9% delivery rates",
    ],
    tags: ["Django REST", "AWS ECS", "PostgreSQL", "Docker", "Cognito", "Route53"],
  },
  {
    title: "Software Developer",
    company: "Incepta Solutions",
    location: "Dhaka, Bangladesh",
    period: "Sep 2024 – Nov 2024",
    type: "Full-time",
    current: false,
    color: "#a78bfa",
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
    highlights: [
      "Designed bug reporting platform with Node.js, Express & MongoDB (+40% tracking efficiency)",
      "Built donation platform with PayPal & SSLCommerz processing $50K+ for cancer patients",
      "Optimized MongoDB queries using indexing & aggregation pipelines (−30% query time)",
    ],
    tags: ["Node.js", "Express", "MongoDB", "PayPal API"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 03 — Work History</p>
          <h2 className="section-heading gradient-text">Experience</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
            style={{
              position: "absolute",
              left: "20px",
              top: 0,
              bottom: 0,
              width: "1px",
              background: "linear-gradient(180deg, var(--gold), rgba(201,168,76,0.1))",
              transformOrigin: "top",
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 + 0.3 }}
              style={{ paddingLeft: "60px", marginBottom: "3rem", position: "relative" }}
            >
              {/* Timeline dot */}
              <div style={{
                position: "absolute",
                left: "12px",
                top: "8px",
                width: "17px",
                height: "17px",
                borderRadius: "50%",
                background: exp.color,
                border: "2px solid var(--bg)",
                boxShadow: `0 0 12px ${exp.color}66`,
                zIndex: 2,
              }}>
                {exp.current && (
                  <div style={{
                    position: "absolute",
                    inset: "-4px",
                    border: `1px solid ${exp.color}`,
                    borderRadius: "50%",
                    animation: "pulse-ring 2s ease-out infinite",
                  }} />
                )}
              </div>

              {/* Card */}
              <motion.div
                className="glass"
                whileHover={{ y: -4, boxShadow: `0 20px 60px ${exp.color}15` }}
                style={{
                  padding: "1.8rem",
                  borderRadius: "6px",
                  transition: "all 0.3s",
                  borderLeft: `2px solid ${exp.color}44`,
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "0.8rem" }}>
                  <div>
                    <h3 style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "1.05rem",
                      fontWeight: "600",
                      color: "var(--text)",
                      marginBottom: "4px",
                    }}>{exp.title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <span style={{ color: exp.color, fontWeight: "600", fontSize: "0.9rem" }}>{exp.company}</span>
                      <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-muted)" }} />
                      <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{exp.location}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.65rem",
                      color: "var(--text-muted)",
                      letterSpacing: "0.1em",
                      marginBottom: "4px",
                    }}>{exp.period}</div>
                    <div style={{
                      padding: "3px 10px",
                      background: exp.current ? `${exp.color}18` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${exp.current ? exp.color + "44" : "rgba(255,255,255,0.08)"}`,
                      borderRadius: "20px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: exp.current ? exp.color : "var(--text-muted)",
                      letterSpacing: "0.1em",
                      display: "inline-block",
                    }}>
                      {exp.current ? "● CURRENT" : exp.type.toUpperCase()}
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <ul style={{ marginBottom: "1rem", paddingLeft: "0", listStyle: "none" }}>
                  {exp.highlights.map((h, hi) => (
                    <li key={hi} style={{
                      fontSize: "0.82rem",
                      color: "var(--text-muted)",
                      lineHeight: "1.7",
                      paddingLeft: "16px",
                      position: "relative",
                      marginBottom: "4px",
                    }}>
                      <span style={{
                        position: "absolute",
                        left: 0,
                        top: "10px",
                        width: "6px",
                        height: "1px",
                        background: exp.color,
                      }} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {exp.tags.map(tag => (
                    <span key={tag} style={{
                      padding: "3px 10px",
                      border: `1px solid ${exp.color}25`,
                      borderRadius: "12px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: exp.color,
                      background: `${exp.color}08`,
                    }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`@keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(2); opacity: 0; } }`}</style>
    </section>
  );
}
