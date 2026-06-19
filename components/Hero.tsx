"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  SiReact, SiNextdotjs, SiNodedotjs,
  SiDjango, SiDocker, SiPostgresql, SiRedis,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { useIsMobile } from "@/hooks/useIsMobile";

const roles = [
  "Senior Full Stack Engineer",
  "AI Platform Developer",
  "Cloud Backend Specialist",
  "System Architect",
];

const outerOrbit = [
  { label: "React", Icon: SiReact, color: "#61DAFB" },
  { label: "Node.js", Icon: SiNodedotjs, color: "#68A063" },
  { label: "AWS", Icon: FaAws, color: "#FF9900" },
  { label: "Next.js", Icon: SiNextdotjs, color: "#E8EDF5" },
];

const innerOrbit = [
  { label: "Django", Icon: SiDjango, color: "#44B78B" },
  { label: "Docker", Icon: SiDocker, color: "#0DB7ED" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { label: "Redis", Icon: SiRedis, color: "#DC382D" },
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
  const isMobile = useIsMobile();

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        padding: isMobile ? "0 1.25rem" : "0 2rem",
        overflow: "hidden",
      }}
    >
      {/* Dark veil for readability */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 70% at 20% 50%, rgba(0,2,15,0.72) 0%, transparent 70%), radial-gradient(ellipse 55% 60% at 78% 40%, rgba(0,2,15,0.45) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        width: "100%",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? "2.5rem" : "4rem",
        alignItems: "center",
        paddingTop: isMobile ? "100px" : "80px",
        paddingBottom: isMobile ? "3rem" : "0",
        position: "relative",
        zIndex: 2,
      }}>

        {/* ── Left: Text Content ── */}
        <div style={{ textAlign: isMobile ? "center" : "left" }}>
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ marginBottom: "1.5rem", display: "flex", justifyContent: isMobile ? "center" : "flex-start" }}
          >
            <span className="section-label" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid rgba(201, 168, 76, 0.35)",
              background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(139,105,20,0.06))",
              padding: "5px 16px",
              borderRadius: "9999px",
              boxShadow: "0 0 20px rgba(201,168,76,0.1)",
            }}>
              <span style={{ color: "var(--gold)" }}>▸</span>
              Available for opportunities
              <span style={{
                display: "inline-block", width: "7px", height: "7px",
                background: "#22c55e", borderRadius: "50%",
                boxShadow: "0 0 10px #22c55e", animation: "live-pulse 2s ease infinite",
              }} />
            </span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <h1 style={{
              fontFamily: "'Cinzel', serif",
              fontSize: isMobile ? "clamp(2rem, 10vw, 3.5rem)" : "clamp(2.5rem, 5vw, 5rem)",
              fontWeight: "700",
              lineHeight: "1.1",
              letterSpacing: "0.02em",
              marginBottom: "0.5rem",
            }}>
              Golam Kibria
              <br />
              <span className="gradient-text-animated">Anik</span>
            </h1>
          </motion.div>

          {/* Typed role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ height: "46px", display: "flex", alignItems: "center", marginBottom: "1.5rem", justifyContent: isMobile ? "center" : "flex-start" }}
          >
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: isMobile ? "0.85rem" : "clamp(0.85rem, 2vw, 1.1rem)",
              color: "var(--text-muted)",
            }}>
              {typedText}
              <span className="typing-cursor" />
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{
              color: "var(--text-muted)",
              lineHeight: "1.8",
              fontSize: "0.95rem",
              maxWidth: isMobile ? "100%" : "520px",
              marginBottom: "2.5rem",
              margin: isMobile ? "0 auto 2.5rem" : "0 0 2.5rem",
            }}
          >
            Building scalable, high-performance web applications with{" "}
            <span style={{ color: "var(--gold)" }}>5+ years</span> of expertise in system
            architecture, microservices, AI platform development, and cloud infrastructure.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            style={{
              display: "flex",
              gap: isMobile ? "1.5rem" : "2rem",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
              justifyContent: isMobile ? "center" : "flex-start",
            }}
          >
            {[
              { num: "5+", label: "Years Experience" },
              { num: "50+", label: "Issues Resolved" },
              { num: "99.9%", label: "Uptime Maintained" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.05 + i * 0.08 }}
              >
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1.8rem", fontWeight: "700",
                  color: "var(--gold)", lineHeight: "1",
                }}>{stat.num}</div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem", color: "var(--text-muted)",
                  letterSpacing: "0.15em", marginTop: "4px",
                }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "13px 28px",
                background: "linear-gradient(135deg, var(--gold), var(--gold-dark))",
                color: "#020408",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem", fontWeight: "600",
                letterSpacing: "0.2em", textTransform: "uppercase",
                textDecoration: "none", borderRadius: "2px",
                boxShadow: "0 8px 32px rgba(201,168,76,0.3)",
                animation: "pulseGlowGold 3s ease-in-out infinite",
                display: "inline-block",
              }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -2, borderColor: "var(--gold)", color: "var(--gold)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "13px 28px",
                border: "1px solid rgba(201, 168, 76, 0.4)",
                color: "var(--text)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem", letterSpacing: "0.2em",
                textTransform: "uppercase", textDecoration: "none",
                borderRadius: "2px", transition: "all 0.3s",
                display: "inline-block",
              }}
            >
              Let&apos;s Talk
            </motion.a>
          </motion.div>
        </div>

        {/* ── Right: Avatar / Orbit ── */}
        {isMobile ? (
          /* Mobile: simple centered avatar */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
          >
            <div style={{ position: "relative" }}>
              {[1, 2].map(i => (
                <div key={i} style={{
                  position: "absolute", inset: `-${i * 14}px`,
                  border: `1px solid rgba(201,168,76,${0.18 - i * 0.05})`,
                  borderRadius: "50%",
                  animation: `pulse-ring ${1.5 + i * 0.5}s ease-out infinite`,
                  animationDelay: `${i * 0.4}s`,
                }} />
              ))}
              <div style={{
                width: "180px", height: "180px", borderRadius: "50%",
                background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)",
                padding: "3px",
                boxShadow: "0 0 60px rgba(201,168,76,0.4)",
              }}>
                <div style={{
                  width: "100%", height: "100%", borderRadius: "50%",
                  background: "var(--surface)", overflow: "hidden",
                }}>
                  <Image
                    src="/anik-1.jpg"
                    alt="Golam Kibria Anik"
                    width={180} height={180}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Desktop: full orbit */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", height: "600px" }}
          >
            {/* Outer orbit */}
            <div style={{
              position: "absolute", width: "500px", height: "500px",
              border: "1px dashed rgba(201,168,76,0.15)", borderRadius: "50%",
              animation: "spin-slow 30s linear infinite",
            }}>
              {outerOrbit.map((item, i) => (
                <div key={item.label} style={{
                  position: "absolute", top: "50%", left: "50%",
                  transform: `rotate(${i * 90}deg) translateX(250px) rotate(-${i * 90}deg)`,
                }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: "6px",
                    padding: "7px 14px",
                    background: "rgba(10,22,40,0.92)",
                    border: `1px solid ${item.color}40`,
                    borderRadius: "20px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                    transform: "translate(-50%, -50%)",
                    whiteSpace: "nowrap",
                    backdropFilter: "blur(8px)",
                    boxShadow: `0 0 16px ${item.color}18`,
                  }}>
                    <item.Icon size={13} style={{ color: item.color }} />
                    <span style={{ color: "var(--text)" }}>{item.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Inner orbit */}
            <div style={{
              position: "absolute", width: "380px", height: "380px",
              border: "1px dashed rgba(0,212,255,0.1)", borderRadius: "50%",
              animation: "spin-slow 20s linear infinite reverse",
            }}>
              {innerOrbit.map((item, i) => (
                <div key={item.label} style={{
                  position: "absolute", top: "50%", left: "50%",
                  transform: `rotate(${i * 90 + 45}deg) translateX(190px) rotate(-${i * 90 + 45}deg)`,
                }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: "5px",
                    padding: "5px 11px",
                    background: "rgba(10,22,40,0.92)",
                    border: `1px solid ${item.color}38`,
                    borderRadius: "20px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.68rem",
                    color: "var(--text-muted)",
                    transform: "translate(-50%, -50%)",
                    whiteSpace: "nowrap",
                    backdropFilter: "blur(8px)",
                  }}>
                    <item.Icon size={12} style={{ color: item.color }} />
                    <span>{item.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Avatar */}
            <div style={{ position: "relative", zIndex: 5 }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{
                  position: "absolute", inset: `-${i * 20}px`,
                  border: `1px solid rgba(201,168,76,${0.15 - i * 0.04})`,
                  borderRadius: "50%",
                  animation: `pulse-ring ${1.5 + i * 0.5}s ease-out infinite`,
                  animationDelay: `${i * 0.4}s`,
                }} />
              ))}
              <div style={{
                width: "220px", height: "220px", borderRadius: "50%",
                background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)",
                padding: "4px",
                boxShadow: "0 0 80px rgba(201,168,76,0.45), 0 0 160px rgba(201,168,76,0.15)",
              }}>
                <div style={{
                  width: "100%", height: "100%", borderRadius: "50%",
                  background: "var(--surface)", overflow: "hidden",
                }}>
                  <Image
                    src="/anik-1.jpg" alt="Golam Kibria Anik"
                    width={220} height={220}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute", top: "5%", right: "10%",
                padding: "12px 20px",
                background: "rgba(10,22,40,0.92)", border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "8px", backdropFilter: "blur(10px)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "var(--gold)", marginBottom: "4px" }}>LOCATION</div>
              <div style={{ fontSize: "0.88rem", fontWeight: "600" }}>Dhaka, Bangladesh</div>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute", bottom: "10%", left: "5%",
                padding: "12px 20px",
                background: "rgba(10,22,40,0.92)", border: "1px solid rgba(0,212,255,0.2)",
                borderRadius: "8px", backdropFilter: "blur(10px)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "var(--cyan)", marginBottom: "4px" }}>STATUS</div>
              <div style={{ fontSize: "0.88rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px #22c55e" }} />
                Open to Work
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: "absolute", bottom: "2rem", left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column",
          alignItems: "center", gap: "8px", zIndex: 2,
        }}
      >
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.3em" }}>SCROLL</span>
        <div style={{
          width: "1px", height: "50px",
          background: "linear-gradient(180deg, var(--gold), transparent)",
          animation: "float 2s ease-in-out infinite",
        }} />
      </motion.div>

      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.5); opacity: 0; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes live-pulse { 0%, 100% { box-shadow: 0 0 10px #22c55e; } 50% { box-shadow: 0 0 18px #22c55e, 0 0 30px rgba(34,197,94,0.4); } }
        @keyframes pulseGlowGold {
          0%, 100% { box-shadow: 0 8px 32px rgba(201,168,76,0.30), 0 0 60px rgba(201,168,76,0.12); }
          50% { box-shadow: 0 12px 44px rgba(201,168,76,0.55), 0 0 90px rgba(201,168,76,0.25); }
        }
        .typing-cursor { display: inline-block; width: 2px; height: 1em; background: var(--gold); margin-left: 2px; animation: blink 1s step-end infinite; vertical-align: text-bottom; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
    </section>
  );
}
