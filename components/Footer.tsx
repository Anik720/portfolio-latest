"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{
      position: "relative",
      zIndex: 2,
      borderTop: "1px solid rgba(201, 168, 76, 0.1)",
      background: "rgba(2, 4, 8, 0.92)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      padding: "2rem clamp(1rem, 5vw, 3rem)",
    }}>
      {/* Top accent line */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "40%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(201, 168, 76, 0.5), rgba(99, 102, 241, 0.3), transparent)",
      }} />

      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
      }}>
        {/* Brand */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          <div style={{
            width: "32px",
            height: "32px",
            background: "linear-gradient(135deg, #c9a84c, #8b6914)",
            borderRadius: "7px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Cinzel', serif",
            fontWeight: "900",
            fontSize: "12px",
            color: "#020408",
            boxShadow: "0 0 20px rgba(201,168,76,0.25)",
          }}>GK</div>
          <div>
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.78rem",
              fontWeight: "700",
              color: "var(--gold)",
              letterSpacing: "0.08em",
            }}>Golam Kibria Anik</div>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.58rem",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
            }}>Senior Full Stack Engineer</div>
          </div>
        </motion.div>

        {/* Copyright */}
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
          letterSpacing: "0.1em",
          textAlign: "center",
        }}>
          © {new Date().getFullYear()} · All rights reserved
        </div>

        {/* Crafted by */}
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
          letterSpacing: "0.12em",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}>
          CRAFTED WITH
          <span style={{ color: "#ef4444", animation: "float 2s ease infinite" }}>♥</span>
          IN DHAKA
        </div>
      </div>
    </footer>
  );
}
