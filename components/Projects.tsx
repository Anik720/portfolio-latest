"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Graaho AI Agent Platform",
    category: "AI Platform",
    description: "Multi-tenant AI agent platform with hierarchical role-based access control. Enables AI agent deployment across Facebook, WhatsApp, and Web platforms with scalable template and instance management.",
    longDesc: "A production-grade multi-tenant backend featuring hierarchical RBAC (superadmin → admin → user), agent template management, instance activation workflows, and 99.9% API uptime.",
    tech: ["Django REST", "PostgreSQL", "AWS ECS", "Cognito", "Docker", "Route53"],
    metrics: ["N+1 resolved", "220→4 queries", "99.9% uptime"],
    color: "var(--gold)",
    gradient: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(139,105,20,0.05))",
    icon: "🤖",
    status: "Production",
    year: "2026",
    image: null,
  },
  {
    id: 2,
    title: "Construction Estimation System",
    category: "Enterprise Platform",
    description: "Role-based construction estimation platform with automated Excel report generation, material management APIs, and workflow optimization reducing estimation time by 35%.",
    longDesc: "Enterprise-grade construction project estimation with PostgreSQL RBAC, material management, cost calculation engines, and automated Excel deliverable generation.",
    tech: ["Django REST", "PostgreSQL", "Excel API", "RBAC", "AWS"],
    metrics: ["-35% estimation time", "Multi-role access", "Auto Excel reports"],
    color: "#a78bfa",
    gradient: "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(109,40,217,0.05))",
    icon: "🏗️",
    status: "Production",
    year: "2026",
    image: null,
  },
  {
    id: 3,
    title: "CARATELL Livestream Commerce",
    category: "E-Commerce",
    description: "Real-time livestream commerce platform enabling jewelry auction events with Twilio Video, Chat & Sync integration, complete order management and PDF invoice generation.",
    longDesc: "Full-featured livestream commerce system with real-time bidding, automated order processing, PDF invoice generation, and complete post-event management increasing engagement by 30%.",
    tech: ["React", "Node.js", "Twilio Video", "Twilio Sync", "MongoDB", "Express"],
    metrics: ["+30% engagement", "+35% order processing", "Real-time sync"],
    color: "var(--cyan)",
    gradient: "linear-gradient(135deg, rgba(0,212,255,0.12), rgba(0,136,204,0.05))",
    icon: "🎥",
    status: "Delivered",
    year: "2023",
    image: null,
  },
  {
    id: 4,
    title: "Email Campaign Platform",
    category: "Marketing Tool",
    description: "Full-featured email campaign management system with AWS SES integration, delivery analytics, tracking, and reporting — achieving 94.9% email delivery rates.",
    longDesc: "Comprehensive campaign management system with audience segmentation, template management, delivery tracking, analytics dashboard, and AWS SES deep integration.",
    tech: ["Django REST", "AWS SES", "PostgreSQL", "Redis", "Celery"],
    metrics: ["94.9% delivery rate", "Real-time analytics", "Bulk sending"],
    color: "#34d399",
    gradient: "linear-gradient(135deg, rgba(52,211,153,0.12), rgba(16,185,129,0.05))",
    icon: "📧",
    status: "Production",
    year: "2026",
    image: null,
  },
  {
    id: 5,
    title: "PRNA Admin Platform",
    category: "Enterprise Admin",
    description: "Administrative management platform for US-based PRNA client built with Java, JSP & Servlet, reducing administrative processing time by 20% through workflow optimization.",
    longDesc: "Enterprise administrative platform with complex workflow management, reporting systems, and integration with existing enterprise infrastructure for PRNA's US operations.",
    tech: ["Java", "JSP", "Servlet", "SQL", "MuleSoft"],
    metrics: ["-20% processing time", "Enterprise integration", "US client"],
    color: "#fb923c",
    gradient: "linear-gradient(135deg, rgba(251,146,60,0.12), rgba(234,88,12,0.05))",
    icon: "⚙️",
    status: "Delivered",
    year: "2024",
    image: null,
  },
  {
    id: 6,
    title: "Cancer Donation Platform",
    category: "Social Impact",
    description: "Donation platform integrating PayPal and SSLCommerz payment gateways, processing $50K+ in charitable contributions for cancer patients through a transparent and secure system.",
    longDesc: "Full-featured donation platform with multi-gateway payment processing (PayPal + SSLCommerz), donor management, campaign tracking, and transparent fund allocation.",
    tech: ["Node.js", "Express", "MongoDB", "PayPal API", "SSLCommerz"],
    metrics: ["$50K+ processed", "Dual payment gateway", "100% transparent"],
    color: "#f472b6",
    gradient: "linear-gradient(135deg, rgba(244,114,182,0.12), rgba(219,39,119,0.05))",
    icon: "❤️",
    status: "Delivered",
    year: "2022",
    image: null,
  },
];

function ProjectCard({ project, index, isInView }: { project: typeof projects[0]; index: number; isInView: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 + 0.2 }}
      whileHover={{ y: -6 }}
      className="glass"
      style={{
        borderRadius: "8px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        border: `1px solid rgba(201, 168, 76, 0.12)`,
        position: "relative",
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Image / Preview area */}
      <div style={{
        height: "180px",
        background: project.gradient,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {/* Replace this with actual project screenshot:
          <img src={project.image || "/images/project-placeholder.jpg"} alt={project.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}>
          <div style={{ fontSize: "3rem" }}>{project.icon}</div>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.6rem",
            color: project.color,
            letterSpacing: "0.2em",
            opacity: 0.7,
          }}>PREVIEW PLACEHOLDER</span>
        </div>

        {/* Shimmer overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.03) 50%, transparent 70%)",
        }} />

        {/* Status badge */}
        <div style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          padding: "4px 10px",
          background: "rgba(2, 4, 8, 0.8)",
          border: `1px solid ${project.color}40`,
          borderRadius: "20px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.58rem",
          color: project.color,
          letterSpacing: "0.1em",
        }}>
          {project.status}
        </div>

        {/* Year */}
        <div style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
        }}>{project.year}</div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.5rem" }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          color: project.color,
          letterSpacing: "0.2em",
          marginBottom: "6px",
        }}>{project.category}</div>

        <h3 style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "1rem",
          fontWeight: "600",
          marginBottom: "0.7rem",
          color: "var(--text)",
        }}>{project.title}</h3>

        <p style={{
          fontSize: "0.8rem",
          color: "var(--text-muted)",
          lineHeight: "1.6",
          marginBottom: "1rem",
        }}>
          {expanded ? project.longDesc : project.description}
        </p>

        {/* Metrics */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1rem" }}>
          {project.metrics.map(m => (
            <span key={m} style={{
              padding: "3px 8px",
              background: `${project.color}10`,
              border: `1px solid ${project.color}30`,
              borderRadius: "4px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.58rem",
              color: project.color,
            }}>{m}</span>
          ))}
        </div>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
          {project.tech.map(t => (
            <span key={t} style={{
              padding: "3px 8px",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "4px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.58rem",
              color: "var(--text-muted)",
            }}>{t}</span>
          ))}
        </div>

        {/* Expand indicator */}
        <div style={{
          marginTop: "1rem",
          textAlign: "right",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          color: project.color,
          opacity: 0.7,
        }}>
          {expanded ? "▲ Less" : "▼ More"}
        </div>
      </div>

      {/* Left border accent */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: "2px",
        background: `linear-gradient(180deg, ${project.color}, transparent)`,
      }} />
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 04 — Portfolio</p>
          <h2 className="section-heading gradient-text">Projects</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
          <p style={{ color: "var(--text-muted)", maxWidth: "500px", margin: "1.5rem auto 0", fontSize: "0.9rem" }}>
            A selection of production systems, enterprise platforms, and client projects
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "1.5rem",
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
