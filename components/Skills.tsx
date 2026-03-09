"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillGroups = [
  {
    category: "Frontend",
    color: "var(--gold)",
    skills: [
      { name: "React.js / Next.js", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "Redux / Zustand", level: 85 },
      { name: "Tailwind / CSS3", level: 90 },
    ],
  },
  {
    category: "Backend",
    color: "var(--cyan)",
    skills: [
      { name: "Node.js / NestJS", level: 95 },
      { name: "Django REST", level: 90 },
      { name: "GraphQL / REST APIs", level: 92 },
      { name: "Apache Kafka / Redis", level: 80 },
    ],
  },
  {
    category: "Cloud & DevOps",
    color: "#a78bfa",
    skills: [
      { name: "AWS (EC2, ECS, Lambda)", level: 88 },
      { name: "Docker / Docker Compose", level: 90 },
      { name: "NGINX / GitHub Actions", level: 82 },
      { name: "PostgreSQL / MongoDB", level: 88 },
    ],
  },
];

const techBadges = [
  "HTML5", "CSS3", "Sass", "Bootstrap", "Tailwind CSS", "React.js", "Next.js", "Redux",
  "RTK Query", "Node.js", "Express.js", "NestJS", "Django", "GraphQL", "JWT", "OAuth2",
  "Microservices", "BullMQ", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma",
  "Sequelize", "Docker", "NGINX", "AWS S3", "AWS EC2", "AWS Lambda", "AWS RDS",
  "AWS Cognito", "AWS SES", "ECS", "Route53", "GitHub Actions", "Jenkins",
  "MuleSoft", "Zoho", "Salesforce",
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} style={{ padding: "8rem 2rem", position: "relative", zIndex: 2 }}>
      {/* Background accent */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "800px",
        height: "600px",
        background: "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 02 — Technical Skills</p>
          <h2 className="section-heading gradient-text">Arsenal</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* Skill bars grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          marginBottom: "4rem",
        }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.15 }}
              className="glass"
              style={{ padding: "2rem", borderRadius: "6px" }}
            >
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.85rem",
                fontWeight: "600",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: group.color,
                marginBottom: "1.8rem",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}>
                <span style={{ width: "20px", height: "1px", background: group.color }} />
                {group.category}
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                      <span style={{ fontSize: "0.85rem", color: "var(--text)" }}>{skill.name}</span>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.7rem",
                        color: group.color,
                      }}>{skill.level}%</span>
                    </div>
                    <div style={{
                      height: "3px",
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.2, delay: gi * 0.15 + si * 0.1 + 0.3, ease: "easeOut" }}
                        style={{
                          height: "100%",
                          background: `linear-gradient(90deg, ${group.color}, ${group.color}88)`,
                          borderRadius: "2px",
                          boxShadow: `0 0 8px ${group.color}44`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="section-label" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            Full Technology Stack
          </p>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.6rem",
            justifyContent: "center",
          }}>
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.02 }}
                whileHover={{ scale: 1.1, borderColor: "var(--gold)", color: "var(--gold)" }}
                style={{
                  padding: "6px 14px",
                  border: "1px solid rgba(201, 168, 76, 0.15)",
                  borderRadius: "20px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.05em",
                  cursor: "default",
                  transition: "all 0.25s",
                  background: "rgba(10, 22, 40, 0.5)",
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
