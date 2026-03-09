"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const roles = [
  "Senior Full Stack Engineer",
  "AI Platform Developer",
  "Cloud Backend Specialist",
  "System Architect",
];

function useTyping(words: string[], speed = 80) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((wordIndex + 1) % words.length);
        }
      }
    }, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, speed]);

  return text;
}

export default function Hero() {
  const typedText = useTyping(roles);
  const orbitRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        padding: "0 2rem",
        overflow: "hidden",
      }}
      className="grid-bg"
    >
      {/* Radial gradient background */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 60% 60% at 60% 50%, rgba(201, 168, 76, 0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(0, 212, 255, 0.04) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        width: "100%",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "4rem",
        alignItems: "center",
        paddingTop: "80px",
        position: "relative",
        zIndex: 2,
      }}
      className="flex-col md:grid-cols-2"
      >
        {/* Left Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ marginBottom: "1.5rem" }}
          >
            <span className="section-label">
              <span style={{ color: "var(--gold)", marginRight: "8px" }}>▸</span>
              Available for opportunities
              <span style={{
                display: "inline-block",
                width: "8px",
                height: "8px",
                background: "#22c55e",
                borderRadius: "50%",
                marginLeft: "12px",
                boxShadow: "0 0 10px #22c55e",
                animation: "float 2s ease infinite",
              }} />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <h1 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              fontWeight: "700",
              lineHeight: "1.1",
              letterSpacing: "0.02em",
              marginBottom: "0.5rem",
            }}>
              Golam Kibria
              <br />
              <span className="gradient-text">Anik</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{
              height: "50px",
              display: "flex",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(0.85rem, 2vw, 1.1rem)",
              color: "var(--text-muted)",
            }}>
              {typedText}
              <span className="typing-cursor" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{
              color: "var(--text-muted)",
              lineHeight: "1.8",
              fontSize: "1rem",
              maxWidth: "520px",
              marginBottom: "2.5rem",
            }}
          >
            Building scalable, high-performance web applications with{" "}
            <span style={{ color: "var(--gold)" }}>4.5+ years</span> of expertise in system
            architecture, microservices, AI platform development, and cloud infrastructure across
            global enterprise clients.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            style={{
              display: "flex",
              gap: "2rem",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { num: "4.5+", label: "Years Experience" },
              { num: "50+", label: "Issues Resolved" },
              { num: "99.9%", label: "Uptime Maintained" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1.8rem",
                  fontWeight: "700",
                  color: "var(--gold)",
                  lineHeight: "1",
                }}>{stat.num}</div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  marginTop: "4px",
                }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a
              href="#projects"
              style={{
                padding: "14px 32px",
                background: "linear-gradient(135deg, var(--gold), var(--gold-dark))",
                color: "#020408",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                fontWeight: "600",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: "2px",
                transition: "all 0.3s",
                boxShadow: "0 8px 32px rgba(201, 168, 76, 0.25)",
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 12px 40px rgba(201, 168, 76, 0.4)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 8px 32px rgba(201, 168, 76, 0.25)")}
            >
              View Projects
            </a>
            <a
              href="#contact"
              style={{
                padding: "14px 32px",
                border: "1px solid rgba(201, 168, 76, 0.4)",
                color: "var(--text)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: "2px",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--gold)";
                el.style.color = "var(--gold)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(201, 168, 76, 0.4)";
                el.style.color = "var(--text)";
              }}
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        </div>

        {/* Right — Avatar Orbit Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            height: "500px",
          }}
        >
          {/* Orbit rings */}
          <div style={{
            position: "absolute",
            width: "380px",
            height: "380px",
            border: "1px dashed rgba(201, 168, 76, 0.15)",
            borderRadius: "50%",
            animation: "spin-slow 30s linear infinite",
          }}>
            {/* Orbiting tech dots */}
            {["React", "Node", "AWS", "Next"].map((tech, i) => (
              <div key={tech} style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `rotate(${i * 90}deg) translateX(190px) rotate(-${i * 90}deg)`,
              }}>
                <div style={{
                  padding: "6px 12px",
                  background: "rgba(10, 22, 40, 0.9)",
                  border: "1px solid rgba(201, 168, 76, 0.3)",
                  borderRadius: "20px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  color: "var(--gold)",
                  transform: "translate(-50%, -50%)",
                  whiteSpace: "nowrap",
                }}>{tech}</div>
              </div>
            ))}
          </div>

          <div style={{
            position: "absolute",
            width: "280px",
            height: "280px",
            border: "1px dashed rgba(0, 212, 255, 0.1)",
            borderRadius: "50%",
            animation: "spin-slow 20s linear infinite reverse",
          }}>
            {["Django", "Docker", "ECS", "Redis"].map((tech, i) => (
              <div key={tech} style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `rotate(${i * 90 + 45}deg) translateX(140px) rotate(-${i * 90 + 45}deg)`,
              }}>
                <div style={{
                  padding: "5px 10px",
                  background: "rgba(10, 22, 40, 0.9)",
                  border: "1px solid rgba(0, 212, 255, 0.2)",
                  borderRadius: "20px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  color: "var(--cyan)",
                  transform: "translate(-50%, -50%)",
                  whiteSpace: "nowrap",
                }}>{tech}</div>
              </div>
            ))}
          </div>

          {/* Center Avatar */}
          <div style={{ position: "relative", zIndex: 5 }}>
            {/* Pulse rings */}
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                position: "absolute",
                inset: `-${i * 15}px`,
                border: `1px solid rgba(201, 168, 76, ${0.15 - i * 0.04})`,
                borderRadius: "50%",
                animation: `pulse-ring ${1.5 + i * 0.5}s ease-out infinite`,
                animationDelay: `${i * 0.4}s`,
              }} />
            ))}

            {/* Avatar frame */}
            <div style={{
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)",
              padding: "3px",
              boxShadow: "0 0 60px rgba(201, 168, 76, 0.3)",
            }}>
              <div style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "var(--surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                position: "relative",
              }}>
                {/* Placeholder avatar */}
                <div style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg, #0d1f3c 0%, #0a1628 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <span style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "3rem",
                    fontWeight: "900",
                    background: "linear-gradient(135deg, var(--gold-light), var(--gold))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}>GK</span>
                </div>
                {/* Replace with: <img src="/images/avatar.jpg" alt="Golam Kibria Anik" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> */}
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: "10%",
              right: "5%",
              padding: "10px 16px",
              background: "rgba(10, 22, 40, 0.9)",
              border: "1px solid rgba(201, 168, 76, 0.3)",
              borderRadius: "8px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "var(--gold)", marginBottom: "2px" }}>LOCATION</div>
            <div style={{ fontSize: "0.8rem", fontWeight: "600" }}>Dhaka, Bangladesh</div>
          </motion.div>

          <motion.div
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              bottom: "15%",
              left: "0%",
              padding: "10px 16px",
              background: "rgba(10, 22, 40, 0.9)",
              border: "1px solid rgba(0, 212, 255, 0.2)",
              borderRadius: "8px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "var(--cyan)", marginBottom: "2px" }}>STATUS</div>
            <div style={{ fontSize: "0.8rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "6px", height: "6px", background: "#22c55e", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px #22c55e" }} />
              Open to Work
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 2,
        }}
      >
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.3em" }}>SCROLL</span>
        <div style={{
          width: "1px",
          height: "50px",
          background: "linear-gradient(180deg, var(--gold), transparent)",
          animation: "float 2s ease-in-out infinite",
        }} />
      </motion.div>

      {/* CSS for spin */}
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.4); opacity: 0; } }
      `}</style>
    </section>
  );
}
