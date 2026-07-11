"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import FadeIn from "./FadeIn";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "8rem 1.5rem", backgroundColor: "#FFF7F5", position: "relative", overflow: "hidden" }}>
      
      {/* Decorative background blurs */}
      <div style={{ position: "absolute", top: "20%", right: "-10%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(212,106,146,0.12) 0%, transparent 70%)", filter: "blur(60px)", borderRadius: "50%", zIndex: 0, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-10%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(244,194,215,0.2) 0%, transparent 70%)", filter: "blur(60px)", borderRadius: "50%", zIndex: 0, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
             <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
             <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Career Path</p>
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, color: "#2B2B2B", marginBottom: "5rem", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Professional Journey.
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
          {experience.map((exp, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <motion.div 
                whileHover={{ y: -10, scale: 1.01 }} 
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{ 
                  backgroundColor: "#FFFFFF", 
                  borderRadius: "2.5rem", 
                  padding: "4rem", 
                  position: "relative", 
                  overflow: "hidden", 
                  boxShadow: "0 25px 50px rgba(212,106,146,0.06)", 
                  border: "1px solid rgba(249,214,228,0.8)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1.5fr",
                  gap: "4rem",
                  alignItems: "center"
                }}
                className="experience-card"
              >
                {/* Abstract Right Icon Watermark */}
                <BriefcaseBusiness size={400} style={{ position: "absolute", right: "-100px", top: "-100px", color: "#F4C2D7", opacity: 0.1, transform: "rotate(15deg)", pointerEvents: "none" }} />
                
                {/* Massive Number Watermark (01, 02) */}
                <div style={{ position: "absolute", left: "-1rem", top: "-3rem", fontSize: "18rem", fontWeight: 900, color: "#F4C2D7", opacity: 0.35, lineHeight: 1, pointerEvents: "none", zIndex: 0, letterSpacing: "-0.05em" }}>
                  {(index + 1).toString().padStart(2, '0')}
                </div>

                {/* Left Side: Role & Company */}
                <div style={{ position: "relative", zIndex: 1, paddingRight: "3rem", borderRight: "1px solid #F9D6E4" }} className="experience-left">
                  <div style={{ display: "inline-flex", alignItems: "center", padding: "0.6rem 1.25rem", backgroundColor: "#FFF0F3", color: "#D46A92", borderRadius: "9999px", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.05em", marginBottom: "2rem", boxShadow: "0 4px 10px rgba(212,106,146,0.05)" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#D46A92", marginRight: "0.5rem" }} />
                    {exp.duration}
                  </div>
                  <h3 className="experience-role-title" style={{ fontSize: "3rem", fontWeight: 800, color: "#2B2B2B", lineHeight: 1.1, marginBottom: "1.5rem", letterSpacing: "-0.03em" }}>
                    {exp.role}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ height: "2px", width: "30px", backgroundColor: "#F4C2D7" }} />
                    <p style={{ fontSize: "1.2rem", color: "#7A3E65", fontWeight: 600 }}>
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Right Side: Details List Box */}
                <div style={{ position: "relative", zIndex: 1, backgroundColor: "#FFF7F5", padding: "2.5rem", borderRadius: "1.5rem", border: "1px solid #F9D6E4", boxShadow: "inset 0 2px 15px rgba(212,106,146,0.03)" }} className="experience-right">
                  <ul style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                    {exp.points.map((point, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + (i * 0.1), duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                        style={{ display: "flex", alignItems: "flex-start", gap: "1.25rem" }}
                      >
                        <div style={{ marginTop: "0.25rem", padding: "0.4rem", backgroundColor: "#FFFFFF", borderRadius: "50%", flexShrink: 0, boxShadow: "0 2px 8px rgba(212,106,146,0.15)", border: "1px solid #F9D6E4" }}>
                          <CheckCircle2 size={22} style={{ color: "#D46A92" }} />
                        </div>
                        <span style={{ fontSize: "1.1rem", color: "#7A5568", lineHeight: 1.8, fontWeight: 500 }}>
                          {point}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .experience-card { grid-template-columns: 1fr !important; gap: 3rem !important; padding: 3rem !important; }
          .experience-left { border-right: none !important; padding-right: 0 !important; border-bottom: 1px solid #F9D6E4; padding-bottom: 3rem; }
        }
        @media (max-width: 640px) {
          .experience-card { padding: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
