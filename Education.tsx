"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";
import FadeIn from "./FadeIn";
import { GraduationCap, BookOpen, Library } from "lucide-react";

export default function Education() {
  return (
    <section id="education" style={{ padding: "10rem 1.5rem", backgroundColor: "#FFF7F5", position: "relative" }}>
       {/* Premium Dot-Matrix Texture */}
       <div style={{ position: "absolute", inset: 0, opacity: 0.6, backgroundImage: "radial-gradient(#F9D6E4 2px, transparent 2px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
       
       <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
         <FadeIn>
           <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
             <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
             <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>Academic Background</p>
           </div>
           <h2 style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)", fontWeight: 900, color: "#2B2B2B", letterSpacing: "-0.03em", lineHeight: 1, marginBottom: "5rem" }}>
             Education <br/>
             <span style={{ color: "#D46A92" }}>& Milestones.</span>
           </h2>
         </FadeIn>

         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="edu-grid">
           
           {/* Item 0: B.Tech */}
           <FadeIn delay={0.1} style={{ gridColumn: "span 1" }}>
             <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ 
                  backgroundColor: "#FFFFFF", 
                  borderRadius: "1.5rem", 
                  padding: "2.5rem 2rem", 
                  position: "relative", 
                  overflow: "hidden",
                  boxShadow: "0 20px 40px rgba(212,106,146,0.06)",
                  border: "1px solid rgba(249,214,228,0.8)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                  minHeight: "320px"
                }}
             >
               <GraduationCap size={200} style={{ position: "absolute", right: "-40px", bottom: "-40px", color: "#FFF0F3", transform: "rotate(-15deg)", pointerEvents: "none" }} />
               
               <div style={{ position: "relative", zIndex: 1 }}>
                 <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 1rem", backgroundColor: "#FFF0F3", color: "#D46A92", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.1em", marginBottom: "1.5rem" }}>
                   <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#D46A92" }} />
                   {education[0].year}
                 </div>
                 <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#2B2B2B", lineHeight: 1.2, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>
                   {education[0].degree}
                 </h3>
                 <p style={{ fontSize: "0.95rem", color: "#7A3E65", fontWeight: 600, marginBottom: "2rem" }}>
                   {education[0].institution}
                 </p>
                 <div style={{ display: "inline-flex", justifyContent: "center", minWidth: "130px", padding: "0.6rem 1.2rem", backgroundColor: "#D46A92", color: "#FFFFFF", borderRadius: "0.75rem", fontSize: "0.9rem", fontWeight: 800, boxShadow: "0 8px 15px rgba(212,106,146,0.25)" }}>
                   {education[0].score}
                 </div>
               </div>
             </motion.div>
           </FadeIn>

           {/* Item 1: Intermediate */}
           <FadeIn delay={0.2} style={{ gridColumn: "span 1" }}>
             <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ 
                  backgroundColor: "#FFF0F3", 
                  borderRadius: "1.5rem", 
                  padding: "2.5rem 2rem", 
                  position: "relative", 
                  overflow: "hidden",
                  border: "1px solid #F9D6E4",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                  minHeight: "320px"
                }}
             >
               <Library size={180} style={{ position: "absolute", right: "-30px", bottom: "-30px", color: "#F4C2D7", opacity: 0.2, transform: "rotate(10deg)", pointerEvents: "none" }} />
               <div style={{ position: "relative", zIndex: 1 }}>
                 <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.1em", fontWeight: 700, marginBottom: "1rem" }}>{education[1].year}</p>
                 <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#2B2B2B", lineHeight: 1.2, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>{education[1].degree}</h3>
                 <p style={{ fontSize: "0.95rem", color: "#7A5568", marginBottom: "2rem", fontWeight: 500 }}>{education[1].institution}</p>
                 <span style={{ display: "inline-flex", justifyContent: "center", minWidth: "130px", padding: "0.6rem 1.2rem", backgroundColor: "#FFFFFF", color: "#D46A92", borderRadius: "0.75rem", fontSize: "0.9rem", fontWeight: 800, border: "2px solid #F9D6E4", boxShadow: "0 5px 15px rgba(212,106,146,0.05)" }}>{education[1].score}</span>
               </div>
             </motion.div>
           </FadeIn>

           {/* Item 2: SSC */}
           <FadeIn delay={0.3} style={{ gridColumn: "span 1" }}>
             <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ 
                  backgroundColor: "#FFFFFF", 
                  borderRadius: "1.5rem", 
                  padding: "2.5rem 2rem", 
                  position: "relative", 
                  overflow: "hidden",
                  boxShadow: "0 15px 35px rgba(212,106,146,0.06)",
                  border: "1px solid #F9D6E4",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                  minHeight: "320px"
                }}
             >
               <BookOpen size={180} style={{ position: "absolute", right: "-30px", bottom: "-30px", color: "#FFF0F3", transform: "rotate(-10deg)", pointerEvents: "none" }} />
               <div style={{ position: "relative", zIndex: 1 }}>
                 <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.1em", fontWeight: 700, marginBottom: "1rem" }}>{education[2].year}</p>
                 <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#2B2B2B", lineHeight: 1.2, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>{education[2].degree}</h3>
                 <p style={{ fontSize: "0.95rem", color: "#7A5568", marginBottom: "2rem", fontWeight: 500 }}>{education[2].institution}</p>
                 <span style={{ display: "inline-flex", justifyContent: "center", minWidth: "130px", padding: "0.6rem 1.2rem", backgroundColor: "#FFF0F3", color: "#D46A92", borderRadius: "0.75rem", fontSize: "0.9rem", fontWeight: 800, border: "2px solid #F9D6E4" }}>{education[2].score}</span>
               </div>
             </motion.div>
           </FadeIn>
         </div>
       </div>

       <style>{`
         @media (max-width: 1024px) {
           .edu-grid { grid-template-columns: repeat(2, 1fr) !important; }
         }
         @media (max-width: 768px) {
           .edu-grid { grid-template-columns: 1fr !important; }
         }
       `}</style>
    </section>
  );
}
