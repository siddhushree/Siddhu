"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";

const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "all 0.3s ease",
          backgroundColor: scrolled ? "rgba(255,247,245,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(244,194,215,0.5)" : "1px solid transparent",
        }}
      >
        <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          <button
            className="nav-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ fontFamily: "var(--font-jetbrains),monospace", fontWeight: 800, color: "#7A3E65", fontSize: "1.15rem", letterSpacing: "-0.02em", background: "none", border: "none", cursor: "pointer" }}
          >
            Siddhushree
          </button>

          <ul style={{ display: "flex", alignItems: "center", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }} className="hidden md:flex">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              const isContact = id === "contact";
              return (
                <li key={link.href} style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      fontSize: "0.875rem", 
                      fontWeight: isActive || isContact ? 600 : 500,
                      color: isContact ? "#FFFFFF" : (isActive ? "#D46A92" : "#7A5568"),
                      background: isContact ? "#D46A92" : "none", 
                      border: "none", 
                      cursor: "pointer",
                      padding: isContact ? "0.4rem 1.25rem" : "0",
                      borderRadius: isContact ? "9999px" : "0",
                      boxShadow: isContact ? "0 4px 12px rgba(212,106,146,0.25)" : "none",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {link.label}
                  </button>
                  {isActive && !isContact && (
                    <motion.span
                      layoutId="nav-dot"
                      style={{ position: "absolute", bottom: "-6px", left: "50%", transform: "translateX(-50%)", width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#D46A92", display: "block" }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <button
            id="mobile-menu-btn"
            className="md:hidden"
            style={{ color: "#7A5568", background: "none", border: "none", cursor: "pointer" }}
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ position: "fixed", top: "64px", left: 0, right: 0, zIndex: 40, backgroundColor: "#FFF7F5", borderBottom: "1px solid #F4C2D7" }}
          >
            <ul style={{ display: "flex", flexDirection: "column", padding: "0.5rem 0", listStyle: "none" }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{ width: "100%", textAlign: "left", padding: "0.75rem 1.5rem", fontSize: "0.875rem", color: "#7A5568", background: "none", border: "none", cursor: "pointer" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
