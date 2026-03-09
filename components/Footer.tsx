"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{
      position: "relative",
      zIndex: 2,
      borderTop: "1px solid rgba(201, 168, 76, 0.1)",
      padding: "2rem",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "30px",
            height: "30px",
            background: "linear-gradient(135deg, #c9a84c, #8b6914)",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Cinzel', serif",
            fontWeight: "900",
            fontSize: "12px",
            color: "#020408",
          }}>GK</div>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color: "var(--text-muted)",
          }}>
            © {new Date().getFullYear()} Golam Kibria Anik. All rights reserved.
          </span>
        </div>

        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
          letterSpacing: "0.15em",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
          CRAFTED WITH
          <span style={{ color: "#ef4444" }}>♥</span>
          IN DHAKA, BANGLADESH
        </div>
      </div>
    </footer>
  );
}
