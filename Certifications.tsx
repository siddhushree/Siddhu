"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Medal, Trophy } from "lucide-react";
import { certifications } from "@/lib/data";
import FadeIn from "./FadeIn";

const icons = [Award, ShieldCheck, Medal, Trophy];

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: "10rem 1.5rem", backgroundColor: "#FFFFFF", position: "relative" }}>
      
      {/* Decorative Gradient Blob */}
      <div style={{ position: "absolute", top: "20%", left: "-10%", width: "40vw", height: "40vw", background: "radial-gradient(circle, rgba(244,194,215,0.4) 0%, transparent 70%)", filter: "blur(60px)", zIndex: 0, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1152px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
             <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
             <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Continuous Learning</p>
          </div>
          <h2 style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)", fontWeight: 900, color: "#2B2B2B", marginBottom: "4rem", letterSpacing: "-0.03em", lineHeight: 1 }}>
            Certifications & <br/>
            <span style={{ color: "#D46A92" }}>Achievements.</span>
          </h2>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }} className="certs-grid">
          {certifications.map((cert, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <FadeIn key={idx} delay={idx * 0.15}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ 
                    backgroundColor: idx % 3 === 0 ? "#FFF7F5" : "#FFFFFF", 
                    borderRadius: "1.5rem", 
                    padding: "2rem 1.75rem", 
                    position: "relative", 
                    overflow: "hidden",
                    border: "1px solid #F9D6E4",
                    boxShadow: "0 20px 40px rgba(212,106,146,0.04)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    minHeight: "auto"
                  }}
                  className="cert-card"
                >
                  {/* Faded Background Watermark */}
                  <Icon size={200} style={{ position: "absolute", right: "-40px", bottom: "-40px", color: "#F4C2D7", opacity: 0.15, transform: "rotate(-15deg)", pointerEvents: "none" }} />

                  <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ display: "inline-flex", padding: "0.75rem", backgroundColor: "#FFF0F3", borderRadius: "1rem", color: "#D46A92", marginBottom: "1.25rem", boxShadow: "0 8px 15px rgba(212,106,146,0.1)" }}>
                      <Icon size={28} strokeWidth={2.5} />
                    </div>
                    
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#2B2B2B", lineHeight: 1.35, marginBottom: "1rem", letterSpacing: "-0.01em" }}>
                      {cert.name}
                    </h3>
                    
                    <p style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "#7A3E65", fontWeight: 700, padding: "0.45rem 1rem", backgroundColor: "rgba(212,106,146,0.08)", borderRadius: "9999px", border: "1px solid rgba(212,106,146,0.15)" }}>
                      {cert.issuer}
                    </p>
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .certs-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .certs-grid { grid-template-columns: 1fr !important; }
          .cert-card { padding: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
