// ============================================================
//  lib/data.ts — All portfolio content as typed constants
//  NO hardcoded strings in components — import from here only
// ============================================================

import type {
  PersonalInfo,
  SkillCategories,
  ExperienceItem,
  ProjectItem,
  EducationItem,
  CertificationItem,
} from "./types";

// ── Personal ─────────────────────────────────────────────────
export const personal: PersonalInfo = {
  name: "Siddhushree Mididoddi",
  roles: ["Data Science Student", "Full Stack Developer", "ML Enthusiast", "Problem Solver"],
  email: "mididoddisiddhushree123@gmail.com",
  phone: "+91-8686533905",
  location: "Warangal, Telangana",
  linkedin: "https://linkedin.com/in/siddhu-shree",
  github: "https://github.com/siddhushree",
  cgpa: "8.50",
  status: "Open to Work",
};

// ── Skills ───────────────────────────────────────────────────
export const skills: SkillCategories = {
  Programming: ["C", "Python", "Java"],
  Web: ["HTML", "CSS", "React", "Node.js", "Express", "MongoDB"],
  Tools: ["Visual Studio Code", "GitHub", "Git", "Jupyter Notebook"],
  Soft: ["Time Management", "Teamwork", "Problem Solver", "Quick Learner", "Adaptable"],
};

// ── Experience ────────────────────────────────────────────────
export const experience: ExperienceItem[] = [
  {
    role: "MERN Full Stack Intern",
    company: "EY GDS (AICTE & Edunet Foundation)",
    duration: "Dec 2024 – Jan 2025",
    points: [
      "Gained practical knowledge in building modern full-stack web applications using the MERN stack",
      "Worked with MongoDB, Express.js, React, and Node.js to build scalable backend APIs",
      "Collaborated on real-world project deliverables under structured mentorship",
    ],
  },
];

// ── Projects ──────────────────────────────────────────────────
export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "News Application",
    desc: "Full-stack news app using React, Express, Node.js, and MongoDB to display dynamic news content with real-time data fetching and a clean responsive interface.",
    stack: ["React", "Express", "Node.js", "MongoDB"],
  },
  {
    number: "02",
    title: "Logistics Delay Prediction System",
    desc: "Predictive delay detection using a Decision Tree (3CA1RT) model, outperforming KNN and Huber. Integrated into a Flask web app for real-time routing and resource allocation insights.",
    stack: ["Python", "Flask", "Decision Tree", "KNN", "Scikit-learn"],
  },
];

// ── Education ─────────────────────────────────────────────────
export const education: EducationItem[] = [
  {
    degree: "B.Tech CSE (Data Science)",
    institution: "Vaagdevi College of Engineering",
    year: "2022 – 2026",
    score: "CGPA: 8.50",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "SR Junior College for Girls",
    year: "2020 – 2022",
    score: "67%",
  },
  {
    degree: "SSC",
    institution: "Fatima Girls High School",
    year: "2020",
    score: "CGPA: 9.8",
  },
];

// ── Certifications ────────────────────────────────────────────
export const certifications: CertificationItem[] = [
  { name: "Internship Certificate", issuer: "CamelQ Private Limited" },
  { name: "Introduction to Data Science", issuer: "Cisco" },
  { name: "Big Data Tools for Beginners", issuer: "Simplilearn" },
  { name: "Data Analysis with Python", issuer: "CognitiveClass.ai" },
];

// ── Nav links ─────────────────────────────────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
