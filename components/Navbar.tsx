"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "0 clamp(1rem, 4vw, 2rem)",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(2, 4, 8, 0.94)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201, 168, 76, 0.12)" : "none",
          transition: "all 0.4s ease",
          boxShadow: scrolled ? "0 0 0 1px rgba(201, 168, 76, 0.05), 0 20px 40px -15px rgba(0,0,0,0.5)" : "none",
        }}
      >
        {/* Logo */}
        <a href="#" style={{ textDecoration: "none", cursor: "none" }}>
          <motion.div
            whileHover={{ scale: 1.04 }}
            style={{ display: "flex", alignItems: "center", gap: "12px" }}
          >
            <div style={{
              position: "relative",
              width: "38px",
              height: "38px",
            }}>
              {/* Rotating border */}
              <div style={{
                position: "absolute",
                inset: "-2px",
                borderRadius: "10px",
                background: "conic-gradient(from 0deg, transparent 0deg, rgba(201,168,76,0.7) 80deg, rgba(139,92,246,0.9) 160deg, rgba(0,212,255,0.6) 200deg, transparent 260deg, rgba(201,168,76,0.5) 320deg, transparent 360deg)",
                animation: "logoRing 5s linear infinite",
                filter: "blur(2px)",
                zIndex: 0,
              }} />
              <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: "9px",
                background: "var(--bg-2)",
                zIndex: 1,
              }} />
              <div style={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                height: "100%",
                background: "linear-gradient(135deg, #c9a84c, #8b6914)",
                borderRadius: "9px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Cinzel', serif",
                fontWeight: "900",
                fontSize: "15px",
                color: "#020408",
              }}>GK</div>
            </div>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.72rem",
              color: "var(--gold)",
              letterSpacing: "0.15em",
              display: "none",
            }}
            className="sm:block"
            >ANIK.DEV</span>
          </motion.div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex" style={{ gap: "2rem", alignItems: "center" }}>
          {links.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              whileHover={{ y: -1 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: active === link.href ? "var(--gold)" : "var(--text-muted)",
                textDecoration: "none",
                transition: "color 0.3s",
                position: "relative",
                cursor: "none",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={e => (e.currentTarget.style.color = active === link.href ? "var(--gold)" : "var(--text-muted)")}
            >
              {link.label}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "9px 22px",
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "2px",
              transition: "all 0.3s",
              background: "transparent",
              cursor: "none",
              boxShadow: "0 0 20px rgba(201,168,76,0.1)",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--gold)";
              el.style.color = "#020408";
              el.style.boxShadow = "0 0 30px rgba(201,168,76,0.4)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.color = "var(--gold)";
              el.style.boxShadow = "0 0 20px rgba(201,168,76,0.1)";
            }}
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            padding: "8px",
            zIndex: 1001,
          }}
        >
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{
                rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                translateY: menuOpen ? (i === 0 ? 7 : i === 2 ? -7 : 0) : 0,
                scaleX: menuOpen && i === 1 ? 0 : 1,
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
              transition={{ duration: 0.25 }}
              style={{
                width: "24px",
                height: "1.5px",
                background: "var(--gold)",
                borderRadius: "2px",
                transformOrigin: "center",
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(2, 4, 8, 0.6)",
                backdropFilter: "blur(4px)",
                zIndex: 997,
              }}
            />
            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                width: "min(300px, 85vw)",
                height: "100dvh",
                background: "rgba(6, 12, 20, 0.98)",
                backdropFilter: "blur(40px)",
                borderLeft: "1px solid rgba(201, 168, 76, 0.15)",
                zIndex: 999,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                padding: "2rem",
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setMenuOpen(false)}
                style={{
                  position: "absolute",
                  top: "1.2rem",
                  right: "1.2rem",
                  background: "none",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "50%",
                  width: "36px",
                  height: "36px",
                  color: "var(--gold)",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >×</button>

              {/* Brand */}
              <div style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "1.4rem",
                fontWeight: "700",
                color: "var(--gold)",
                marginBottom: "2rem",
                letterSpacing: "0.1em",
              }}>GK ANIK</div>

              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "1.1rem",
                    color: "var(--text)",
                    textDecoration: "none",
                    letterSpacing: "0.1em",
                    padding: "0.9rem 2rem",
                    width: "100%",
                    textAlign: "center",
                    borderRadius: "4px",
                    transition: "all 0.25s",
                    border: "1px solid transparent",
                    cursor: "pointer",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--gold)";
                    el.style.borderColor = "rgba(201,168,76,0.2)";
                    el.style.background = "rgba(201,168,76,0.05)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--text)";
                    el.style.borderColor = "transparent";
                    el.style.background = "transparent";
                  }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  marginTop: "1.5rem",
                  padding: "12px 32px",
                  border: "1px solid var(--gold)",
                  color: "var(--gold)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  borderRadius: "2px",
                  cursor: "pointer",
                }}
              >
                Hire Me
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
