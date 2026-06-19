"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SiReact, SiNodedotjs } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { TechBadge } from "@/lib/techIcons";

const skillGroups = [
  {
    category: "Frontend",
    color: "var(--gold)",
    colorRgb: "201, 168, 76",
    Icon: SiReact,
    iconColor: "#61DAFB",
    skills: [
      { name: "React.js / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Redux / Zustand / RTK", level: 85 },
      { name: "Tailwind / CSS3 / Sass", level: 92 },
    ],
  },
  {
    category: "Backend",
    color: "var(--cyan)",
    colorRgb: "0, 212, 255",
    Icon: SiNodedotjs,
    iconColor: "#68A063",
    skills: [
      { name: "Node.js / NestJS", level: 95 },
      { name: "Django REST Framework", level: 92 },
      { name: "GraphQL / REST APIs", level: 90 },
      { name: "Apache Kafka / BullMQ", level: 80 },
    ],
  },
  {
    category: "Cloud & DevOps",
    color: "var(--violet)",
    colorRgb: "139, 92, 246",
    Icon: FaAws,
    iconColor: "#FF9900",
    skills: [
      { name: "AWS (EC2, ECS, Lambda, RDS)", level: 88 },
      { name: "Docker / Docker Compose", level: 92 },
      { name: "NGINX / GitHub Actions", level: 82 },
      { name: "PostgreSQL / MongoDB / Redis", level: 90 },
    ],
  },
];

const techBadges = [
  "HTML5", "CSS3", "Sass", "Tailwind CSS", "Bootstrap",
  "JavaScript", "TypeScript",
  "React.js", "Next.js", "Angular", "Redux", "RTK Query",
  "Node.js", "Express.js", "NestJS", "Django", "GraphQL",
  "JWT", "OAuth2", "Microservices", "BullMQ", "Celery", "Stripe", "Swagger",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Sequelize",
  "Docker", "NGINX", "AWS S3", "AWS EC2", "AWS Lambda", "AWS RDS",
  "AWS Cognito", "AWS SES", "ECS", "Route53", "GitHub Actions", "Jenkins",
  "MuleSoft", "Zoho CRM", "Twilio", "PayPal API", "Git", "GitHub",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
const badgeItem = {
  hidden: { opacity: 0, scale: 0.7 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{ padding: "clamp(4rem, 10vw, 8rem) clamp(1rem, 5vw, 3rem)", position: "relative", zIndex: 2 }}
    >
      {/* Glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "900px", height: "600px",
        background: "radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
          style={{ textAlign: "center", marginBottom: "clamp(3rem, 6vw, 5rem)" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>// 02 — Technical Skills</p>
          <h2 className="section-heading gradient-text-animated">Arsenal</h2>
          <div className="gold-line" style={{ maxWidth: "200px", margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* Skill bar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.15 }}
              style={{
                padding: "2rem",
                borderRadius: "12px",
                background: "rgba(10, 22, 40, 0.72)",
                border: `1px solid rgba(${group.colorRgb}, 0.18)`,
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.4s ease",
              }}
              whileHover={{
                y: -6,
                boxShadow: `0 24px 60px rgba(${group.colorRgb}, 0.18), 0 0 0 1px rgba(${group.colorRgb}, 0.25)`,
              }}
            >
              {/* Top accent */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: `linear-gradient(90deg, transparent, ${group.color}, transparent)`,
              }} />

              {/* Card header with icon */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.8rem" }}>
                <div style={{
                  width: "38px", height: "38px", borderRadius: "10px",
                  background: `rgba(${group.colorRgb}, 0.12)`,
                  border: `1px solid rgba(${group.colorRgb}, 0.28)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <group.Icon size={18} style={{ color: group.iconColor }} />
                </div>
                <h3 style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.82rem", fontWeight: "700",
                  letterSpacing: "0.18em", textTransform: "uppercase",
                  color: group.color,
                }}>{group.category}</h3>
              </div>

              {/* Skill bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.3rem" }}>
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
                      <span style={{ fontSize: "0.8rem", color: "var(--text)" }}>{skill.name}</span>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.65rem", color: group.color, fontWeight: "600",
                      }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: "4px", background: `rgba(${group.colorRgb}, 0.1)`, borderRadius: "2px", overflow: "hidden" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.3, delay: gi * 0.15 + si * 0.1 + 0.3, ease: "easeOut" }}
                        style={{
                          height: "100%",
                          background: `linear-gradient(90deg, ${group.color}, rgba(${group.colorRgb}, 0.6))`,
                          borderRadius: "2px",
                          boxShadow: `0 0 10px rgba(${group.colorRgb}, 0.5)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech badge cloud with icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="section-label" style={{ textAlign: "center", marginBottom: "1.8rem" }}>
            Full Technology Stack
          </p>
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center" }}
          >
            {techBadges.map((tech) => (
              <motion.div key={tech} variants={badgeItem}>
                <TechBadge
                  name={tech}
                  iconSize={12}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "0.62rem",
                    cursor: "default",
                    transition: "all 0.25s ease",
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
