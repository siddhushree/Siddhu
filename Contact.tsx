"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight, MapPin, Sparkles } from "lucide-react";

const LinkedinIcon = ({ size = 22, color = "#fff" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.605 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GithubIcon = ({ size = 22, color = "#fff" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z" />
  </svg>
);
import { personal } from "@/lib/data";
import FadeIn from "./FadeIn";

const socials = [
  {
    id: "contact-email-btn",
    label: "Email Me",
    handle: personal.email,
    icon: Mail,
    href: `mailto:${personal.email}`,
    accent: "#D46A92",
    bg: "linear-gradient(135deg, #FFF0F5 0%, #FFE4EE 100%)",
    glow: "rgba(212,106,146,0.25)",
  },
  {
    id: "contact-github-btn",
    label: "GitHub",
    handle: "github.com/siddhushree",
    icon: GithubIcon,
    href: personal.github,
    accent: "#2B2B2B",
    bg: "linear-gradient(135deg, #F5F5F7 0%, #EBEBF0 100%)",
    glow: "rgba(43,43,43,0.15)",
  },
  {
    id: "contact-linkedin-btn",
    label: "LinkedIn",
    handle: "linkedin.com/in/siddhu-shree",
    icon: LinkedinIcon,
    href: personal.linkedin,
    accent: "#7A3E65",
    bg: "linear-gradient(135deg, #F7F0FF 0%, #EFE0FF 100%)",
    glow: "rgba(122,62,101,0.2)",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "10rem 1.5rem",
        background: "linear-gradient(160deg, #FFF7FB 0%, #FFFFFF 40%, #FFF0F7 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative floating orbs */}
      <div style={{ position: "absolute", top: "-5%", right: "-8%", width: "45vw", height: "45vw", background: "radial-gradient(circle, rgba(244,194,215,0.45) 0%, transparent 65%)", filter: "blur(70px)", zIndex: 0, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: "35vw", height: "35vw", background: "radial-gradient(circle, rgba(180,120,200,0.25) 0%, transparent 65%)", filter: "blur(60px)", zIndex: 0, pointerEvents: "none" }} />

      {/* Huge watermark text */}
      <div style={{ position: "absolute", bottom: "0", left: "50%", transform: "translateX(-50%)", fontSize: "clamp(6rem, 18vw, 16rem)", fontWeight: 900, color: "rgba(212,106,146,0.05)", whiteSpace: "nowrap", letterSpacing: "-0.04em", lineHeight: 1, userSelect: "none", pointerEvents: "none", zIndex: 0 }}>
        CONTACT
      </div>

      <div style={{ maxWidth: "1152px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
            <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Get In Touch</p>
          </div>
          <h2 style={{ fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 900, color: "#2B2B2B", letterSpacing: "-0.03em", lineHeight: 1, marginBottom: "6rem" }}>
            Let&apos;s build something <br />
            <span style={{ color: "#D46A92" }}>beautiful together.</span>
          </h2>
        </FadeIn>

        {/* Bento Grid Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "auto auto auto", gap: "1.5rem" }} className="contact-grid">

          {/* Big CTA Hero Card */}
          <FadeIn delay={0.1} style={{ gridColumn: "1 / 2", gridRow: "1 / 4" }} className="contact-cta">
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                background: "linear-gradient(145deg, #D46A92 0%, #7A3E65 60%, #4A1942 100%)",
                borderRadius: "2.5rem",
                padding: "3.5rem",
                height: "100%",
                minHeight: "420px",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Inner glow orb */}
              <div style={{ position: "absolute", top: "-20%", right: "-10%", width: "60%", height: "60%", background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: "-15%", left: "-10%", width: "50%", height: "50%", background: "radial-gradient(circle, rgba(255,200,220,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "9999px", padding: "0.5rem 1rem", marginBottom: "2rem", backdropFilter: "blur(10px)" }}>
                  <Sparkles size={14} color="#fff" />
                  <span style={{ fontSize: "0.75rem", color: "#fff", fontWeight: 600, letterSpacing: "0.05em" }}>Available for opportunities</span>
                </div>
                <h3 style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "#FFFFFF", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>
                  Open to Work &amp; <br /> Collaborations
                </h3>
                <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, maxWidth: "380px" }}>
                  I&apos;m actively looking for full-time roles, internships, and exciting projects. If you have an idea or opportunity — I&apos;d love to hear from you!
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "2rem" }}>
                <MapPin size={16} color="rgba(255,255,255,0.6)" />
                <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-jetbrains),monospace" }}>Warangal, Telangana, India</span>
              </div>
            </motion.div>
          </FadeIn>

          {/* Social Cards */}
          {socials.map((social, idx) => {
            const Icon = social.icon;
            return (
              <FadeIn key={social.id} delay={0.2 + idx * 0.1}>
                <motion.a
                  id={social.id}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  whileHover={{ y: -6, boxShadow: `0 20px 40px ${social.glow}` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1.25rem",
                    padding: "1.75rem 2rem",
                    borderRadius: "1.75rem",
                    background: social.bg,
                    border: "1px solid rgba(212,106,146,0.12)",
                    textDecoration: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                    <div style={{ width: "52px", height: "52px", borderRadius: "1.125rem", backgroundColor: social.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: `0 8px 20px ${social.glow}` }}>
                      <Icon size={22} color="#fff" strokeWidth={2} />
                    </div>
                    <div>
                      <p style={{ fontSize: "1rem", fontWeight: 800, color: "#2B2B2B", marginBottom: "0.3rem" }}>{social.label}</p>
                      <p className="contact-social-handle" style={{ fontSize: "0.72rem", fontFamily: "var(--font-jetbrains),monospace", color: "#7A5568", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "180px" }}>{social.handle}</p>
                    </div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid rgba(212,106,146,0.15)" }}>
                    <ArrowUpRight size={16} color={social.accent} strokeWidth={2.5} />
                  </div>
                </motion.a>
              </FadeIn>
            );
          })}

        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
          }
          .contact-grid > *:first-child {
            grid-column: 1 !important;
            grid-row: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
