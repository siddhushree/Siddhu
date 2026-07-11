"use client";

import { motion } from "framer-motion";
import { Code2, Globe, Wrench, Users } from "lucide-react";
import { skills } from "@/lib/data";
import FadeIn from "./FadeIn";

const allSkills = Object.values(skills).flat();

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "8rem 0", backgroundColor: "#FFFFFF", position: "relative", overflow: "hidden" }}>
      
      {/* Huge background watermark */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 0, opacity: 0.03 }}>
        <h2 style={{ fontSize: "20vw", fontWeight: 900, color: "#D46A92", letterSpacing: "-0.05em", whiteSpace: "nowrap" }}>EXPERTISE</h2>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
             <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
             <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Technical Arsenal</p>
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, color: "#2B2B2B", marginBottom: "4rem", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            What I work with.
          </h2>
        </FadeIn>

        {/* Dynamic Grid Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: "1.5rem" }}>
          
          {/* Programming - Vibrant Solid */}
          <FadeIn delay={0.1} style={{ gridColumn: "span 6" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ y: -5 }} transition={{ duration: 0.3 }}
              style={{ background: "linear-gradient(135deg, #D46A92 0%, #7A3E65 100%)", borderRadius: "2rem", padding: "3rem", height: "100%", position: "relative", overflow: "hidden", boxShadow: "0 15px 35px rgba(122,62,101,0.15)" }}
            >
              <Code2 size={240} style={{ position: "absolute", bottom: "-40px", right: "-40px", color: "#FFFFFF", opacity: 0.08, transform: "rotate(-15deg)" }} />
              <h3 style={{ fontSize: "2rem", fontWeight: 800, color: "#FFFFFF", marginBottom: "2rem", letterSpacing: "-0.02em" }}>Programming</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", position: "relative", zIndex: 1 }}>
                {skills.Programming.map(s => (
                  <span key={s} style={{ padding: "0.5rem 1.25rem", borderRadius: "9999px", backgroundColor: "rgba(255,255,255,0.15)", color: "#FFFFFF", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", fontSize: "0.9rem", fontWeight: 600 }}>{s}</span>
                ))}
              </div>
            </motion.div>
          </FadeIn>

          {/* Web - Soft Blush */}
          <FadeIn delay={0.2} style={{ gridColumn: "span 6" }} className="col-span-12-mobile">
             <motion.div 
              whileHover={{ y: -5 }} transition={{ duration: 0.3 }}
              style={{ backgroundColor: "#FFF0F3", borderRadius: "2rem", padding: "3rem", height: "100%", position: "relative", overflow: "hidden", border: "1px solid #F9D6E4" }}
            >
              <Globe size={240} style={{ position: "absolute", bottom: "-40px", right: "-40px", color: "#D46A92", opacity: 0.05, transform: "rotate(10deg)" }} />
              <h3 style={{ fontSize: "2rem", fontWeight: 800, color: "#2B2B2B", marginBottom: "2rem", letterSpacing: "-0.02em" }}>Web Dev</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", position: "relative", zIndex: 1 }}>
                {skills.Web.map(s => (
                  <span key={s} style={{ padding: "0.5rem 1.25rem", borderRadius: "9999px", backgroundColor: "#FFFFFF", color: "#D46A92", border: "1px solid #F9D6E4", fontSize: "0.9rem", fontWeight: 600, boxShadow: "0 4px 10px rgba(212,106,146,0.05)" }}>{s}</span>
                ))}
              </div>
            </motion.div>
          </FadeIn>

          {/* Tools - White Glass */}
          <FadeIn delay={0.3} style={{ gridColumn: "span 7" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ y: -5 }} transition={{ duration: 0.3 }}
              style={{ backgroundColor: "#FFFFFF", borderRadius: "2rem", padding: "3rem", height: "100%", position: "relative", overflow: "hidden", border: "1px solid #F9D6E4", boxShadow: "0 10px 30px rgba(212,106,146,0.06)" }}
            >
              <Wrench size={240} style={{ position: "absolute", bottom: "-40px", right: "-40px", color: "#F4C2D7", opacity: 0.2, transform: "rotate(-10deg)" }} />
              <h3 style={{ fontSize: "2rem", fontWeight: 800, color: "#2B2B2B", marginBottom: "2rem", letterSpacing: "-0.02em" }}>Tools & Platforms</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", position: "relative", zIndex: 1 }}>
                {skills.Tools.map(s => (
                  <span key={s} style={{ padding: "0.5rem 1.25rem", borderRadius: "9999px", backgroundColor: "#F4C2D7", color: "#7A3E65", fontSize: "0.9rem", fontWeight: 600 }}>{s}</span>
                ))}
              </div>
            </motion.div>
          </FadeIn>

          {/* Soft - Minimal Outlined */}
          <FadeIn delay={0.4} style={{ gridColumn: "span 5" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ y: -5 }} transition={{ duration: 0.3 }}
              style={{ backgroundColor: "transparent", borderRadius: "2rem", padding: "3rem", height: "100%", position: "relative", overflow: "hidden", border: "2px solid rgba(212,106,146,0.15)" }}
            >
              <Users size={240} style={{ position: "absolute", bottom: "-40px", right: "-40px", color: "#D46A92", opacity: 0.04, transform: "rotate(5deg)" }} />
              <h3 style={{ fontSize: "2rem", fontWeight: 800, color: "#2B2B2B", marginBottom: "2rem", letterSpacing: "-0.02em" }}>Soft Skills</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", position: "relative", zIndex: 1 }}>
                {skills.Soft.map(s => (
                  <span key={s} style={{ padding: "0.5rem 1.25rem", borderRadius: "9999px", backgroundColor: "transparent", color: "#7A5568", border: "1px solid rgba(212,106,146,0.3)", fontSize: "0.9rem", fontWeight: 600 }}>{s}</span>
                ))}
              </div>
            </motion.div>
          </FadeIn>

        </div>
      </div>

      {/* Double Tilted Marquee Footer */}
      <div style={{ marginTop: "10rem", transform: "rotate(-3deg) scale(1.1)", position: "relative", zIndex: 2, display: "flex", flexDirection: "column" }}>
        {/* Row 1 - Right to Left */}
        <div style={{ display: "flex", overflow: "hidden", backgroundColor: "#D46A92", padding: "1.25rem 0", boxShadow: "0 10px 30px rgba(212,106,146,0.2)" }}>
           <div className="marquee-fast" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
             {[...allSkills, ...allSkills, ...allSkills].map((skill, i) => (
               <div key={i} style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
                 <span style={{ color: "#FFFFFF", fontSize: "1.5rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", whiteSpace: "nowrap" }}>{skill}</span>
                 <span style={{ color: "#F4C2D7", fontSize: "1rem" }}>✦</span>
               </div>
             ))}
           </div>
        </div>
        
        {/* Row 2 - Left to Right */}
        <div style={{ display: "flex", overflow: "hidden", backgroundColor: "#FFF0F3", padding: "1.25rem 0", borderBottom: "1px solid #F9D6E4" }}>
           <div className="marquee-fast-reverse" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
             {[...allSkills, ...allSkills, ...allSkills].reverse().map((skill, i) => (
               <div key={i} style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
                 <span style={{ color: "#D46A92", fontSize: "1.5rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", whiteSpace: "nowrap" }}>{skill}</span>
                 <span style={{ color: "#7A3E65", fontSize: "1rem" }}>✦</span>
               </div>
             ))}
           </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .col-span-12-mobile { grid-column: span 12 !important; }
        }
        
        .marquee-fast {
          display: flex;
          width: max-content;
          animation: marqueeFast 25s linear infinite;
        }
        .marquee-fast-reverse {
          display: flex;
          width: max-content;
          animation: marqueeFastRev 25s linear infinite;
        }
        
        @keyframes marqueeFast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marqueeFastRev {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
