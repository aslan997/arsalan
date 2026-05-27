"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const experiences = [
  {
    company: "Softlinks FZCO",
    role: "Senior Frontend Developer",
    period: "May 2023 — Present",
    location: "Islamabad, Pakistan",
    current: true,
    highlights: [
      "Led frontend development of multiple production-grade applications using React.js and Next.js, focusing on scalability and performance",
      "Implemented SSR, SSG, and code splitting strategies, significantly improving application load performance and SEO metrics",
      "Developed real-time features including live task updates and in-app messaging systems using WebSockets",
      "Integrated secure authentication systems including JWT and Google OAuth",
      "Improved state management and API efficiency using Redux Toolkit Query",
      "Built responsive, accessible UI components using modern design patterns and modular architecture",
    ],
    tech: ["React.js", "Next.js", "Redux Toolkit", "WebSockets", "JWT", "OAuth", "SSR", "SSG"],
  },
  {
    company: "Imobilize",
    role: "Senior Frontend Developer",
    period: "Mar 2022 — May 2023",
    location: "Islamabad, Pakistan",
    current: false,
    highlights: [
      "Developed full-stack applications with strong emphasis on frontend performance and user experience",
      "Built interactive dashboards and data visualizations using Chart.js",
      "Implemented real-time updates and user activity tracking via WebSockets",
      "Designed scalable UI architecture ensuring seamless integration with REST APIs",
      "Worked with Firebase (Realtime DB & Cloud Functions) for event-driven features",
    ],
    tech: ["React.js", "Chart.js", "WebSockets", "Firebase", "REST APIs", "Node.js"],
  },
  {
    company: "Cudy Technologies",
    role: "Full Stack Developer",
    period: "May 2021 — Feb 2022",
    location: "Singapore (Remote)",
    current: false,
    highlights: [
      "Developed reusable and scalable UI components using React.js across a major EdTech platform",
      "Contributed to key platform modules: Study Planner, Dispute Resolution System, and Voucher System",
      "Improved UI consistency and performance across multiple application modules",
      "Collaborated with backend teams to integrate APIs and ensure smooth data flow",
    ],
    tech: ["React.js", "JavaScript", "REST APIs", "HTML5", "CSS3"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section id="experience" ref={ref} style={{ padding: "120px 8vw", background: "var(--black)", position: "relative" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        style={{ marginBottom: "4rem" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
          <div style={{ width: "40px", height: "2px", background: "var(--red)" }} />
          <span className="section-label">Career Path</span>
        </div>
        <h2 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontFamily: "var(--font-barlow)", fontWeight: 800, textTransform: "uppercase", lineHeight: 1 }}>
          Work <span style={{ color: "var(--red)" }}>Experience</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "3rem", maxWidth: "1200px" }}>
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ position: "relative" }}
        >
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "2px", background: "rgba(245,240,235,0.06)" }} />
          <motion.div
            animate={{ y: active * 90 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ position: "absolute", left: 0, width: "2px", height: "70px", background: "var(--red)", zIndex: 2 }}
          />
          {experiences.map((exp, i) => (
            <button
              key={exp.company}
              onClick={() => setActive(i)}
              style={{
                display: "block", width: "100%", textAlign: "left",
                background: "none", border: "none", cursor: "none",
                padding: "1.25rem 1.5rem",
                marginBottom: "0.5rem",
                transition: "all 0.2s",
              }}
            >
              <div style={{ fontSize: "15px", fontFamily: "var(--font-barlow)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: active === i ? "var(--white)" : "var(--gray-mid)", marginBottom: "4px", transition: "color 0.2s" }}>{exp.company}</div>
              <div style={{ fontSize: "11px", color: active === i ? "var(--red)" : "var(--gray-dark)", fontFamily: "var(--font-dm-mono)", transition: "color 0.2s" }}>{exp.period}</div>
              {exp.current && <div style={{ display: "inline-block", marginTop: "6px", padding: "2px 8px", background: "rgba(232,33,10,0.15)", border: "1px solid rgba(232,33,10,0.3)", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--red)" }}>Current</div>}
            </button>
          ))}
        </motion.div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: "easeOut" as const }}
            style={{
              padding: "2rem 2.5rem",
              background: "rgba(245,240,235,0.03)",
              border: "1px solid rgba(245,240,235,0.06)",
              clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)",
            }}
          >
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "28px", fontFamily: "var(--font-barlow)", fontWeight: 800, textTransform: "uppercase", color: "var(--white)", marginBottom: "4px" }}>{experiences[active].role}</h3>
              <div style={{ fontSize: "14px", color: "var(--red)", fontFamily: "var(--font-dm-mono)" }}>{experiences[active].company} — {experiences[active].location}</div>
            </div>

            <ul style={{ listStyle: "none", marginBottom: "2rem" }}>
              {experiences[active].highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  style={{ display: "flex", gap: "12px", marginBottom: "0.875rem", alignItems: "flex-start" }}
                >
                  <div style={{ width: "6px", height: "6px", background: "var(--red)", flexShrink: 0, marginTop: "6px", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
                  <span style={{ fontSize: "14px", color: "var(--gray-mid)", lineHeight: 1.7, fontFamily: "var(--font-dm-sans)" }}>{h}</span>
                </motion.li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {experiences[active].tech.map((t) => (
                <span key={t} style={{ padding: "4px 12px", background: "rgba(232,33,10,0.08)", border: "1px solid rgba(232,33,10,0.2)", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--red)", fontFamily: "var(--font-dm-mono)" }}>{t}</span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
