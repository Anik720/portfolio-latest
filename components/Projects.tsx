"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TechBadge } from "@/lib/techIcons";
import { useIsMobile } from "@/hooks/useIsMobile";

const professionalProjects = [
  {
    id: 1,
    title: "Graaho AI Agent Platform",
    category: "AI Platform",
    description: "Multi-tenant AI agent platform with hierarchical RBAC. Enables AI agent deployment across Facebook, WhatsApp, and Web with scalable template and instance management.",
    longDesc: "Production-grade multi-tenant backend with hierarchical RBAC (superadmin → admin → user), agent template management, instance activation workflows, Stripe billing (prepaid/postpaid/trial), token-based wallet system for AI resource consumption, and 99.9% API uptime. Eliminated N+1 queries — reduced DB calls from ~220 to ~4.",
    tech: ["Django REST", "PostgreSQL", "AWS ECS", "Cognito", "Docker", "Route53", "Stripe", "Celery"],
    metrics: ["220→4 DB queries", "99.9% uptime", "Multi-platform"],
    colorHex: "#c9a84c",
    status: "Production",
    year: "2026",
  },
  {
    id: 2,
    title: "Construction Estimation System",
    category: "Enterprise Platform",
    description: "Role-based construction estimation platform with automated Excel report generation, material management APIs, and workflow optimization reducing estimation time by 35%.",
    longDesc: "Enterprise-grade construction project estimation with PostgreSQL RBAC, material management, cost calculation engines, and automated Excel deliverable generation used by engineering teams daily.",
    tech: ["Django REST", "PostgreSQL", "Excel API", "RBAC", "AWS S3"],
    metrics: ["−35% estimation time", "Multi-role RBAC", "Auto Excel reports"],
    colorHex: "#8b5cf6",
    status: "Production",
    year: "2026",
  },
  {
    id: 3,
    title: "CARATELL Livestream Commerce",
    category: "E-Commerce",
    description: "Real-time livestream commerce platform enabling jewelry auction events with Twilio Video, Chat & Sync integration, complete order management and automated PDF invoice generation.",
    longDesc: "Full-featured livestream commerce system with real-time bidding, automated order processing, PDF invoice generation, and complete post-event management increasing engagement by 30%.",
    tech: ["React.js", "Node.js", "Twilio Video", "Twilio Sync", "MongoDB", "Express.js"],
    metrics: ["+30% engagement", "+35% order efficiency", "Real-time sync"],
    colorHex: "#00d4ff",
    status: "Delivered",
    year: "2023",
  },
  {
    id: 4,
    title: "Email Campaign Platform",
    category: "Marketing Tool",
    description: "Full-featured email campaign management system with AWS SES integration, delivery analytics, tracking, and reporting — achieving 94.9% email delivery rates.",
    longDesc: "Comprehensive campaign management with audience segmentation, template management, delivery tracking, analytics dashboard, and AWS SES deep integration with Celery task queuing.",
    tech: ["Django REST", "AWS SES", "PostgreSQL", "Redis", "Celery"],
    metrics: ["94.9% delivery rate", "Real-time analytics", "Bulk sending"],
    colorHex: "#34d399",
    status: "Production",
    year: "2026",
  },
  {
    id: 5,
    title: "PRNA Admin Platform",
    category: "Enterprise Admin",
    description: "Administrative management platform for US-based PRNA client built with Java, JSP & Servlet, reducing administrative processing time by 20% through workflow optimization.",
    longDesc: "Enterprise administrative platform with complex workflow management, reporting systems, MuleSoft integration boosted throughput by 15%, and Zoho CRM automation (+25% efficiency).",
    tech: ["Java", "JSP", "Servlet", "SQL", "MuleSoft", "Zoho CRM"],
    metrics: ["−20% processing time", "+15% throughput", "US enterprise"],
    colorHex: "#fb923c",
    status: "Delivered",
    year: "2024",
  },
  {
    id: 6,
    title: "Cancer Donation Platform",
    category: "Social Impact",
    description: "Donation platform integrating PayPal and SSLCommerz payment gateways, processing $50K+ in charitable contributions for cancer patients through a transparent and secure system.",
    longDesc: "Full-featured donation platform with multi-gateway payment processing (PayPal + SSLCommerz), donor management, campaign tracking, and transparent fund allocation with MongoDB aggregation pipelines.",
    tech: ["Node.js", "Express.js", "MongoDB", "PayPal API", "SSLCommerz"],
    metrics: ["$50K+ processed", "Dual gateway", "100% transparent"],
    colorHex: "#f472b6",
    status: "Delivered",
    year: "2022",
  },
];

const personalProjects = [
  {
    id: 7,
    title: "Coaching Center Management System",
    category: "Full Stack",
    description: "Multi-module coaching center management system covering 10+ operational domains: student & teacher management, attendance, fee collection, salary processing, and admission workflows.",
    longDesc: "Next.js 16 App Router + NestJS backend with Redux Toolkit (20+ slices). Implements PDF report generation (fee receipts, salary slips, attendance sheets), SMS notifications, multi-step fee collection with category-based assignment, and role-based route protection.",
    tech: ["Next.js", "NestJS", "MongoDB", "Redux Toolkit", "TypeScript", "Tailwind CSS"],
    metrics: ["10+ domains", "PDF reports", "SMS alerts"],
    colorHex: "#10b981",
    status: "Personal",
    year: "2024",
  },
  {
    id: 8,
    title: "Grocery Booking — Production REST API",
    category: "Backend",
    description: "Production-grade grocery booking REST API with JWT auth, role-based access control, distributed Redis locking to prevent overselling, and atomic DB transactions for consistency.",
    longDesc: "NestJS + PostgreSQL API with access/refresh token rotation, Redis-backed token blacklisting, optimistic locking on grocery items, atomic order creation with inventory deduction, Redis caching (5-min TTL), and Node.js clustering for multi-core utilization. Containerized with Docker + NGINX.",
    tech: ["NestJS", "PostgreSQL", "Prisma ORM", "Redis", "Docker", "NGINX", "JWT", "Swagger"],
    metrics: ["Distributed locking", "Atomic transactions", "Multi-core clustering"],
    colorHex: "#6366f1",
    status: "Personal",
    year: "2024",
  },
];

function ProjectCard({ project, index, isInView }: { project: typeof professionalProjects[0]; index: number; isInView: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 + 0.2 }}
      whileHover={{ y: -6 }}
      onClick={() => setExpanded(!expanded)}
      style={{
        borderRadius: "8px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        border: `1px solid rgba(201, 168, 76, 0.12)`,
        background: "rgba(10, 22, 40, 0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        position: "relative",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = project.colorHex + "44";
        el.style.boxShadow = `0 24px 60px ${project.colorHex}20, 0 0 0 1px ${project.colorHex}14`;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(201, 168, 76, 0.12)";
        el.style.boxShadow = "none";
      }}
    >
      {/* Left accent border */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "3px",
        background: `linear-gradient(180deg, ${project.colorHex}, ${project.colorHex}33)`,
      }} />
      {/* Top shimmer */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: `linear-gradient(90deg, transparent, ${project.colorHex}55, transparent)`,
      }} />

      {/* Card header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1rem 1.4rem 0.6rem 1.4rem",
        borderBottom: `1px solid ${project.colorHex}14`,
      }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem",
          color: project.colorHex, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: "700",
        }}>{project.category}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.56rem", color: "var(--text-muted)" }}>{project.year}</span>
          <span style={{
            padding: "3px 9px",
            background: `${project.colorHex}14`, border: `1px solid ${project.colorHex}38`,
            borderRadius: "20px", fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.56rem", color: project.colorHex, letterSpacing: "0.08em",
          }}>● {project.status}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.2rem 1.4rem 1.4rem 1.4rem" }}>
        <h3 style={{
          fontFamily: "'Cinzel', serif", fontSize: "1rem",
          fontWeight: "600", marginBottom: "0.7rem",
          color: "var(--text)", lineHeight: "1.3",
        }}>{project.title}</h3>

        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: "1.65", marginBottom: "1rem" }}>
          {expanded ? project.longDesc : project.description}
        </p>

        {/* Metrics */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "0.9rem" }}>
          {project.metrics.map(m => (
            <span key={m} style={{
              padding: "3px 9px",
              background: `${project.colorHex}0f`, border: `1px solid ${project.colorHex}2e`,
              borderRadius: "4px", fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.6rem", color: project.colorHex, fontWeight: "600",
            }}>{m}</span>
          ))}
        </div>

        {/* Tech stack with icons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "0.9rem" }}>
          {project.tech.map(t => (
            <TechBadge key={t} name={t} iconSize={10} />
          ))}
        </div>

        {/* Expand toggle */}
        <div style={{
          display: "flex", alignItems: "center", gap: "5px",
          fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem",
          color: project.colorHex, opacity: 0.7,
        }}>
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }}>▼</motion.span>
          {expanded ? "Show less" : "Read more"}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isMobile = useIsMobile();

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(340px, 1fr))",
    gap: "1.5rem",
  };

  return (
    <section id="projects" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      {/* Glow */}
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "800px", height: "500px",
        background: "radial-gradient(ellipse, rgba(139,92,246,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 04 — Portfolio</p>
          <h2 className="section-heading gradient-text-animated">Projects</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
          <p style={{ color: "var(--text-muted)", maxWidth: "500px", margin: "1.5rem auto 0", fontSize: "0.9rem", lineHeight: "1.7" }}>
            Production systems, enterprise platforms, and personal engineering projects
          </p>
        </motion.div>

        {/* Professional Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ marginBottom: "4rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1.5rem", letterSpacing: "0.25em" }}>
            ⬡ Professional Projects
          </p>
          <div style={gridStyle}>
            {professionalProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
            ))}
          </div>
        </motion.div>

        {/* Personal Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="section-label" style={{ marginBottom: "1.5rem", letterSpacing: "0.25em" }}>
            ⬡ Personal Projects
          </p>
          <div style={gridStyle}>
            {personalProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
