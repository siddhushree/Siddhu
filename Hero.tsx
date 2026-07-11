"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";

const floatingSkills = ["Python", "React", "Machine Learning", "Next.js", "MongoDB", "Tailwind CSS"];

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", backgroundColor: "#FFF7F5", paddingTop: "60px" }}>
      
      <div style={{ maxWidth: "1350px", margin: "0 auto", padding: "0 2rem", width: "100%", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 10 }}>
        
        {/* Left Side Content */}
        <div style={{ flex: "1 1 600px", maxWidth: "800px", zIndex: 20 }} className="hero-content">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", padding: "0.5rem 1.25rem", borderRadius: "9999px", backgroundColor: "#FFFFFF", border: "1px solid #F9D6E4", boxShadow: "0 4px 14px rgba(212,106,146,0.06)", marginBottom: "2.5rem" }}
          >
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#34D399", display: "inline-block", boxShadow: "0 0 8px rgba(52, 211, 153, 0.6)" }} />
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#7A5568", letterSpacing: "0.02em" }}>
              Available for Internships & Jobs - 2026
            </span>
          </motion.div>

          {/* Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)", fontWeight: 900, lineHeight: 0.85, letterSpacing: "-0.05em", marginBottom: "2.5rem" }}
          >
            <div style={{ color: "#2B2B2B", marginBottom: "0.5rem" }}>Siddhushree</div>
            <div style={{ color: "#D46A92" }}>Mididoddi</div>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            style={{ fontSize: "1.05rem", color: "#7A5568", lineHeight: 1.7, maxWidth: "520px", fontWeight: 400 }}
          >
            Data Science & Engineering student specializing in Machine Learning, Full-Stack Development & AI. Building intelligent solutions that bridge the gap between data and seamless digital experiences.
          </motion.p>
          
        </div>

        {/* Right Side Visuals (Hidden on smaller screens) */}
        <div className="hidden lg:block" style={{ position: "absolute", right: "2rem", top: "50%", transform: "translateY(-50%)", width: "500px", height: "500px", zIndex: 10 }}>
          
          {/* Faint Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, border: "1px solid rgba(212,106,146,0.15)", borderRadius: "50%" }}
          />

          {/* Floating Accent Dot */}
          <motion.div
            animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: "absolute", top: "20%", left: "10%", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#D46A92", boxShadow: "0 0 15px rgba(212,106,146,0.5)" }}
          />

          {/* Floating Skills Pills placed around the bottom of the circle */}
          <div style={{ position: "absolute", bottom: "5%", left: "-10%", right: "10%", display: "flex", flexWrap: "wrap", gap: "0.8rem", justifyContent: "flex-end" }}>
            {floatingSkills.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                style={{ padding: "0.5rem 1.25rem", backgroundColor: "#FFFFFF", border: "1px solid #F9D6E4", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 600, color: "#7A5568", boxShadow: "0 4px 16px rgba(212,106,146,0.06)" }}
              >
                {skill}
              </motion.span>
            ))}
          </div>

        </div>

      </div>

      {/* Vertical Text (OPEN TO WORK) on far right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
        style={{ position: "absolute", right: "2rem", top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center" }}
        className="hidden xl:flex"
      >
        <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "0.7rem", letterSpacing: "0.25em", color: "#C4A0AE", fontWeight: 600, fontFamily: "var(--font-jetbrains),monospace" }}>
          OPEN TO WORK
        </span>
      </motion.div>
      
      {/* Background glow decoration */}
      <div style={{ position: "absolute", top: "10%", right: "-10%", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(212,106,146,0.06) 0%, transparent 60%)", borderRadius: "50%", pointerEvents: "none", zIndex: 0 }} />

    </section>
  );
}
