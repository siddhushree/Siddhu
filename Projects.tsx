"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import FadeIn from "./FadeIn";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "10rem 1.5rem", backgroundColor: "#FFFFFF", position: "relative" }}>
      
      {/* Decorative Background */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,106,146,0.3), transparent)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        
        {/* Header */}
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
             <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
             <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Featured Work</p>
          </div>
          <div className="projects-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem", marginBottom: "6rem" }}>
            <h2 style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)", fontWeight: 900, color: "#2B2B2B", letterSpacing: "-0.03em", lineHeight: 1 }}>
              Creative <br/>
              <span style={{ color: "#D46A92" }}>Endeavors.</span>
            </h2>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              style={{ padding: "1rem 2rem", borderRadius: "9999px", backgroundColor: "transparent", border: "2px solid #D46A92", color: "#D46A92", fontWeight: 700, fontSize: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}
            >
              View All Projects <ExternalLink size={20} />
            </motion.button>
          </div>
        </FadeIn>

        {/* Asymmetrical Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "3rem", paddingBottom: "4rem" }} className="projects-grid">
          {projects.map((project, idx) => (
            <FadeIn 
              key={project.number} 
              delay={idx * 0.2} 
              style={{ marginTop: idx % 2 !== 0 ? "8rem" : "0" }} // Asymmetrical offset
              className="project-card-wrapper"
            >
              <motion.div
                initial="initial"
                whileHover="hover"
                style={{ 
                  position: "relative", 
                  height: "600px", 
                  borderRadius: "2.5rem", 
                  overflow: "hidden", 
                  boxShadow: "0 30px 60px rgba(212,106,146,0.1)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end"
                }}
              >
                {/* Dynamic Background Visual */}
                <motion.div 
                  variants={{
                    initial: { scale: 1 },
                    hover: { scale: 1.05 }
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ 
                    position: "absolute", inset: 0, zIndex: 0,
                    background: idx === 0 
                      ? "radial-gradient(circle at top right, #F9D6E4 0%, #FFF0F3 100%)" 
                      : "linear-gradient(135deg, #FFF0F3 0%, #F4C2D7 100%)"
                  }}
                >
                  {/* Abstract SVG Patterns */}
                  {idx === 0 ? (
                    <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="none" style={{ opacity: 0.4 }}>
                      <path d="M0,100 Q150,200 400,50 L400,400 L0,400 Z" fill="#FFFFFF" />
                      <circle cx="300" cy="150" r="40" fill="#D46A92" opacity="0.2" />
                      <rect x="50" y="50" width="100" height="150" rx="20" fill="#FFFFFF" opacity="0.5" transform="rotate(15 50 50)" />
                      <rect x="180" y="250" width="120" height="80" rx="20" fill="#D46A92" opacity="0.1" transform="rotate(-10 180 250)" />
                    </svg>
                  ) : (
                    <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="none" style={{ opacity: 0.4 }}>
                      <path d="M0,300 Q200,100 400,200 L400,400 L0,400 Z" fill="#FFFFFF" opacity="0.5" />
                      <circle cx="100" cy="200" r="10" fill="#7A3E65" opacity="0.3" />
                      <circle cx="200" cy="150" r="15" fill="#D46A92" opacity="0.3" />
                      <circle cx="350" cy="250" r="20" fill="#7A3E65" opacity="0.2" />
                      <line x1="100" y1="200" x2="200" y2="150" stroke="#7A3E65" strokeWidth="2" opacity="0.2" />
                      <line x1="200" y1="150" x2="350" y2="250" stroke="#D46A92" strokeWidth="2" opacity="0.2" />
                    </svg>
                  )}
                  
                  {/* Giant Number Watermark */}
                  <div style={{ position: "absolute", top: "-2rem", right: "2rem", fontSize: "15rem", fontWeight: 900, color: "#FFFFFF", opacity: 0.5, letterSpacing: "-0.05em", lineHeight: 1 }}>
                    {project.number}
                  </div>
                </motion.div>

                {/* Glassmorphic Content Panel */}
                <motion.div 
                  variants={{
                    initial: { y: 0 },
                    hover: { y: -15 }
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ 
                    position: "relative", zIndex: 1, 
                    margin: "1.5rem", 
                    padding: "2.5rem", 
                    backgroundColor: "rgba(255, 255, 255, 0.85)", 
                    backdropFilter: "blur(20px)", 
                    borderRadius: "2rem", 
                    border: "1px solid rgba(255, 255, 255, 0.5)",
                    boxShadow: "0 10px 30px rgba(212,106,146,0.1)"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                    <h3 style={{ fontSize: "2rem", fontWeight: 800, color: "#2B2B2B", letterSpacing: "-0.02em", lineHeight: 1.2, maxWidth: "80%" }}>
                      {project.title}
                    </h3>
                    <motion.div 
                      variants={{
                        initial: { rotate: 0, backgroundColor: "#FFF0F3", color: "#D46A92" },
                        hover: { rotate: 45, backgroundColor: "#D46A92", color: "#FFFFFF" }
                      }}
                      style={{ padding: "0.75rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                    >
                      <ArrowUpRight size={24} />
                    </motion.div>
                  </div>
                  
                  <p style={{ fontSize: "1.05rem", color: "#7A5568", lineHeight: 1.6, marginBottom: "2rem" }}>
                    {project.desc}
                  </p>

                  {/* Tech Stack Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {project.stack.map((tech) => (
                      <span key={tech} style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#7A3E65", fontWeight: 700, padding: "0.4rem 1rem", borderRadius: "9999px", backgroundColor: "rgba(212,106,146,0.1)", border: "1px solid rgba(212,106,146,0.15)" }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .projects-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
          .project-card-wrapper { margin-top: 0 !important; }
        }
      `}</style>
    </section>
  );
}
