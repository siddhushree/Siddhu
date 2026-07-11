"use client";

import { MapPin, Mail, Briefcase, Sparkles, ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";
import FadeIn from "./FadeIn";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" style={{ padding: "8rem 1.5rem", backgroundColor: "#FFF7F5", position: "relative", overflow: "hidden" }}>
      
      {/* Decorative background blur */}
      <div style={{ position: "absolute", top: "10%", left: "-10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(212,106,146,0.15) 0%, transparent 70%)", filter: "blur(40px)", borderRadius: "50%", zIndex: 0, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
             <div style={{ height: "1px", width: "40px", backgroundColor: "#D46A92" }} />
             <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.75rem", color: "#D46A92", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }}>About me</p>
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, color: "#2B2B2B", marginBottom: "4rem", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Behind the code.
          </h2>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: "1.5rem" }}>

          {/* Bio Card - Large, White, with decorative background element */}
          <FadeIn delay={0.05} style={{ gridColumn: "span 8" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              style={{ backgroundColor: "#FFFFFF", borderRadius: "2rem", padding: "3rem", height: "100%", position: "relative", overflow: "hidden", boxShadow: "0 10px 40px rgba(212,106,146,0.06)", border: "1px solid rgba(255,255,255,0.5)" }}
            >
              {/* Abstract decorative shape inside bio card */}
              <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "250px", height: "250px", background: "linear-gradient(135deg, #F4C2D7 0%, rgba(244,194,215,0) 100%)", borderRadius: "50%", opacity: 0.5, pointerEvents: "none" }} />
              <Sparkles style={{ position: "absolute", top: "2.5rem", right: "2.5rem", color: "#F9D6E4", width: "48px", height: "48px" }} />
              
              <h3 style={{ fontSize: "1.85rem", fontWeight: 800, color: "#2B2B2B", marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>
                Hi, I'm <span style={{ color: "#D46A92" }}>{personal.name.split(" ")[0]}</span>
              </h3>
              <p style={{ color: "#7A5568", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "1.5rem", maxWidth: "90%", fontWeight: 400 }}>
                A final-year B.Tech Computer Science Engineering (Data Science) student at Vaagdevi College of Engineering. I build things for the web and work with data — always curious, always learning.
              </p>
              <p style={{ color: "#7A5568", fontSize: "1.1rem", lineHeight: 1.8, maxWidth: "90%", fontWeight: 400 }}>
                I blend full-stack development with machine learning to create meaningful, real-world solutions. My goal is to build products that not only work flawlessly under the hood but look stunning on the surface.
              </p>
            </motion.div>
          </FadeIn>

          {/* CGPA Card - Vibrant Solid Gradient */}
          <FadeIn delay={0.1} style={{ gridColumn: "span 4" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              style={{ background: "linear-gradient(135deg, #D46A92 0%, #7A3E65 100%)", borderRadius: "2rem", padding: "3rem", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative", overflow: "hidden", boxShadow: "0 15px 30px rgba(122,62,101,0.2)" }}
            >
              {/* Decorative circles inside */}
              <div style={{ position: "absolute", bottom: "-30%", left: "-20%", width: "180px", height: "180px", border: "2px solid rgba(255,255,255,0.1)", borderRadius: "50%" }} />
              <div style={{ position: "absolute", top: "-20%", right: "-20%", width: "120px", height: "120px", border: "2px solid rgba(255,255,255,0.1)", borderRadius: "50%" }} />

              <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.8rem", color: "rgba(255,255,255,0.7)", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1rem", position: "relative", zIndex: 1 }}>Academic CGPA</p>
              
              <div style={{ position: "relative", zIndex: 1 }}>
                <motion.p 
                  initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
                  style={{ fontSize: "6.5rem", fontWeight: 900, color: "#FFFFFF", lineHeight: 1, letterSpacing: "-0.05em", textShadow: "0 10px 20px rgba(0,0,0,0.15)" }}
                >
                  {personal.cgpa}
                </motion.p>
                <p style={{ fontFamily: "var(--font-jetbrains),monospace", color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", marginTop: "0.5rem", fontWeight: 500 }}>out of 10.0</p>
              </div>
            </motion.div>
          </FadeIn>

          {/* Location Card - Soft Pink Background */}
          <FadeIn delay={0.15} style={{ gridColumn: "span 4" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ y: -5 }}
              style={{ backgroundColor: "#F4C2D7", borderRadius: "2rem", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", position: "relative", overflow: "hidden" }}
            >
               <div style={{ padding: "1rem", backgroundColor: "rgba(255,255,255,0.4)", borderRadius: "1.25rem", width: "fit-content", marginBottom: "1.5rem" }}>
                 <MapPin size={32} style={{ color: "#7A3E65" }} />
               </div>
               <div>
                  <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.7rem", color: "#7A3E65", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem", fontWeight: 700 }}>Location</p>
                  <p style={{ color: "#2B2B2B", fontSize: "1.2rem", fontWeight: 800, letterSpacing: "-0.01em" }}>{personal.location}</p>
               </div>
            </motion.div>
          </FadeIn>

          {/* Email Card - Interactive Hover Fill */}
          <FadeIn delay={0.2} style={{ gridColumn: "span 4" }} className="col-span-12-mobile">
            <a href={`mailto:${personal.email}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
              <motion.div 
                whileHover="hover"
                initial="rest"
                style={{ backgroundColor: "#FFFFFF", borderRadius: "2rem", padding: "2rem", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden", border: "1px solid #F9D6E4", boxShadow: "0 4px 20px rgba(212,106,146,0.05)" }}
              >
                <motion.div 
                  variants={{ rest: { y: "100%" }, hover: { y: 0 } }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ position: "absolute", inset: 0, backgroundColor: "#D46A92", zIndex: 0, borderRadius: "2rem" }}
                />
                
                <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ padding: "1rem", backgroundColor: "#FFF0F3", borderRadius: "1.25rem", width: "fit-content" }} className="icon-bg-flip">
                    <Mail size={32} style={{ color: "#D46A92" }} className="icon-flip" />
                  </div>
                  <ArrowUpRight size={24} style={{ color: "#C4A0AE" }} className="arrow-flip" />
                </div>

                <div style={{ position: "relative", zIndex: 1, marginTop: "2rem" }}>
                  <p className="text-flip-sub" style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.7rem", color: "#C4A0AE", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem", fontWeight: 700 }}>Drop a line</p>
                  <p className="text-flip-main" style={{ color: "#2B2B2B", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.01em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{personal.email}</p>
                </div>
              </motion.div>
            </a>
          </FadeIn>

          {/* Status Card - Glassmorphism */}
          <FadeIn delay={0.25} style={{ gridColumn: "span 4" }} className="col-span-12-mobile">
            <motion.div 
              whileHover={{ y: -5 }}
              style={{ background: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(20px)", borderRadius: "2rem", padding: "2rem", border: "1px solid rgba(255,255,255,0.8)", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 8px 32px rgba(212,106,146,0.05)" }}
            >
               <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                 <div style={{ padding: "1rem", backgroundColor: "#FFFFFF", borderRadius: "1.25rem", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
                   <Briefcase size={32} style={{ color: "#D46A92" }} />
                 </div>
               </div>

               <div>
                 <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "0.7rem", color: "#C4A0AE", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem", fontWeight: 700 }}>Current Status</p>
                 <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <motion.div 
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }} 
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#34D399", boxShadow: "0 0 14px rgba(52,211,153,0.8)" }} 
                    />
                    <p style={{ color: "#2B2B2B", fontSize: "1.15rem", fontWeight: 800, letterSpacing: "-0.01em" }}>{personal.status}</p>
                 </div>
               </div>
            </motion.div>
          </FadeIn>

        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .col-span-12-mobile { grid-column: span 6 !important; }
        }
        @media (max-width: 640px) {
          .col-span-12-mobile { grid-column: span 12 !important; }
        }

        /* Interactive Hover Animations for Email Card */
        a:hover .icon-flip { color: #D46A92 !important; transition: color 0.3s ease; }
        a:hover .icon-bg-flip { background-color: #FFFFFF !important; transition: background-color 0.3s ease; }
        a:hover .arrow-flip { color: #FFFFFF !important; transform: translate(4px, -4px); transition: all 0.3s ease; }
        a:hover .text-flip-sub { color: rgba(255,255,255,0.8) !important; transition: color 0.3s ease; }
        a:hover .text-flip-main { color: #FFFFFF !important; transition: color 0.3s ease; }
        
        .icon-flip, .icon-bg-flip, .arrow-flip, .text-flip-sub, .text-flip-main { transition: all 0.3s ease; }
      `}</style>
    </section>
  );
}
