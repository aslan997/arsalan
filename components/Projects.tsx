"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    id: "01",
    title: "Zapply — AI Job Platform",
    category: "Next.js · AI · Supabase · Browser Extension",
    description: "AI-accelerated job portal with intelligent matching and application tracking. Includes an AI resume builder with live preview and PDF export, plus a browser extension that auto-fills job application forms across major job boards by parsing the user's profile in real time.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Supabase", "PostgreSQL", "Browser Extension", "AI Integration"],
    featured: true,
  },
  {
    id: "02",
    title: "Real-Time Collaboration Platform",
    category: "Full Stack · React · WebSockets",
    description: "A live task management and messaging platform built with React, WebSockets, and Redux Toolkit. Features real-time updates, in-app notifications, user presence indicators, and multi-room chat.",
    tech: ["React.js", "WebSockets", "Redux Toolkit", "Node.js", "JWT"],
    featured: true,
  },
  {
    id: "03",
    title: "SSR E-Commerce Storefront",
    category: "Next.js · Performance · SEO",
    description: "High-performance storefront built with Next.js leveraging SSR and SSG for sub-second load times. Integrated Google OAuth, cart state management, and dynamic product pages with perfect Lighthouse scores.",
    tech: ["Next.js", "SSR", "SSG", "Google OAuth", "RTK Query"],
    featured: true,
  },
  {
    id: "04",
    title: "Analytics Dashboard",
    category: "Data Visualization · Chart.js",
    description: "Interactive analytics dashboard with Chart.js visualizations, real-time data updates via WebSockets, user activity tracking, and Firebase Cloud Functions for event-driven data pipelines.",
    tech: ["React.js", "Chart.js", "Firebase", "WebSockets"],
    featured: false,
  },
  {
    id: "05",
    title: "EdTech Learning Platform",
    category: "React · Modules · API Integration",
    description: "Key modules for Cudy Technologies' platform — Study Planner, Dispute Resolution System, and Voucher System. Focused on performance, UI consistency, and API integration across multiple teams.",
    tech: ["React.js", "JavaScript", "REST APIs", "CSS3"],
    featured: false,
  },
];

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.8, ease: "easeOut" as const }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        padding: "2rem",
        background: hovered ? "var(--card-bg-hover)" : "var(--card-bg)",
        backdropFilter: "blur(var(--card-backdrop))",
        border: `1px solid ${hovered ? "rgba(232,33,10,0.25)" : "var(--card-border)"}`,
        borderRadius: "12px",
        boxShadow: "var(--card-shadow)",
        transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
        cursor: "default",
      }}
    >
      <motion.div
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.4 }}
        style={{ position: "absolute", top: 0, left: 0, height: "2px", background: "var(--red)", borderRadius: "12px 12px 0 0" }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
        <span style={{ fontSize: "48px", fontFamily: "var(--font-barlow)", fontWeight: 800, color: "var(--red-surface)", lineHeight: 1 }}>{project.id}</span>
        {project.featured && (
          <span style={{ padding: "3px 10px", background: "var(--red-surface)", border: "1px solid var(--red-border)", borderRadius: "20px", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--red)" }}>Featured</span>
        )}
      </div>

      <h3 style={{ fontSize: "22px", fontFamily: "var(--font-barlow)", fontWeight: 700, textTransform: "uppercase", marginBottom: "0.5rem", color: hovered ? "var(--white)" : "var(--gray-light)", transition: "color 0.2s" }}>{project.title}</h3>
      <div style={{ fontSize: "11px", color: "var(--red)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-dm-mono)", marginBottom: "1rem" }}>{project.category}</div>
      <p style={{ fontSize: "14px", color: "var(--gray-mid)", lineHeight: 1.7, fontFamily: "var(--font-dm-sans)", marginBottom: "1.5rem" }}>{project.description}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {project.tech.map(t => (
          <span key={t} style={{ padding: "3px 10px", background: "var(--tag-bg)", borderRadius: "4px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--gray-mid)", fontFamily: "var(--font-dm-mono)" }}>{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} style={{ padding: "var(--pad-v) var(--pad-h)", background: "var(--section-alt)", position: "relative", transition: "background-color 0.3s ease" }}>
      <div className="section-divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: "4rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
          <div style={{ width: "40px", height: "2px", background: "var(--red)" }} />
          <span className="section-label">Selected Work</span>
        </div>
        <h2 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontFamily: "var(--font-barlow)", fontWeight: 800, textTransform: "uppercase", lineHeight: 1, color: "var(--white)" }}>
          Featured <span style={{ color: "var(--red)" }}>Projects</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "var(--grid-halves)", gap: "1.5rem", maxWidth: "1200px" }}>
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} inView={inView} />)}
      </div>

      <div className="section-divider" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }} />
    </section>
  );
}
