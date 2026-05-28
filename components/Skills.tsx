"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillGroups = [
  {
    category: "Core",
    skills: [
      { name: "React.js", level: 95 }, { name: "Next.js", level: 93 },
      { name: "TypeScript", level: 88 }, { name: "JavaScript ES6+", level: 96 },
    ],
  },
  {
    category: "State & Data",
    skills: [
      { name: "Redux Toolkit", level: 90 }, { name: "RTK Query", level: 88 },
      { name: "GraphQL", level: 80 }, { name: "REST APIs", level: 95 },
    ],
  },
  {
    category: "Infrastructure",
    skills: [
      { name: "WebSockets", level: 85 }, { name: "Firebase", level: 82 },
      { name: "Node.js", level: 75 }, { name: "GCP", level: 70 },
    ],
  },
  {
    category: "Styling & Tools",
    skills: [
      { name: "HTML5 / CSS3", level: 97 }, { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 85 }, { name: "Git", level: 90 },
    ],
  },
];

const tags = ["SSR", "SSG", "Code Splitting", "JWT Auth", "OAuth", "Express.js", "Chart.js", "Performance Optimization", "Responsive Design", "Accessibility", "SEO", "CI/CD"];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} style={{ marginBottom: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontSize: "13px", fontFamily: "var(--font-dm-sans)", color: "var(--gray-light)" }}>{name}</span>
        <span style={{ fontSize: "11px", fontFamily: "var(--font-dm-mono)", color: "var(--red)" }}>{level}%</span>
      </div>
      <div style={{ height: "3px", background: "var(--divider-color)", position: "relative", borderRadius: "2px" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: "easeOut" as const }}
          style={{ position: "absolute", inset: 0, background: "var(--red)", transformOrigin: "left", borderRadius: "2px" }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 0] } : {}}
          transition={{ duration: 0.4, delay: delay + 1, repeat: 0 }}
          style={{ position: "absolute", right: `${100 - level}%`, top: "-3px", width: "6px", height: "9px", background: "var(--white)", borderRadius: "1px" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} style={{ padding: "var(--pad-v) var(--pad-h)", background: "var(--section-alt)", position: "relative", transition: "background-color 0.3s ease" }}>
      <div className="section-divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: "4rem" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
          <div style={{ width: "40px", height: "2px", background: "var(--red)" }} />
          <span className="section-label">Technical Arsenal</span>
        </div>
        <h2 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontFamily: "var(--font-barlow)", fontWeight: 800, textTransform: "uppercase", lineHeight: 1, color: "var(--white)" }}>
          Skills &amp; <span style={{ color: "var(--red)" }}>Expertise</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "var(--grid-quarters)", gap: "2.5rem", maxWidth: "1200px" }}>
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: gi * 0.1, duration: 0.7, ease: "easeOut" as const }}
          >
            <div style={{ marginBottom: "1.5rem", paddingBottom: "0.75rem", borderBottom: "1px solid var(--red-border-strong)" }}>
              <span style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--red)", fontFamily: "var(--font-dm-mono)" }}>
                {group.category}
              </span>
            </div>
            {group.skills.map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={gi * 0.1 + i * 0.08} />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Tag cloud */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.7 }}
        style={{ marginTop: "4rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}
      >
        {tags.map((tag) => (
          <motion.span
            key={tag}
            whileHover={{ background: "var(--red-surface)", borderColor: "var(--red-border)" }}
            style={{
              padding: "6px 16px",
              border: "1px solid var(--card-border)",
              borderRadius: "20px",
              fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase",
              fontFamily: "var(--font-dm-mono)", color: "var(--gray-mid)",
              background: "var(--tag-bg)",
              transition: "all 0.2s",
              cursor: "default",
            }}
          >{tag}</motion.span>
        ))}
      </motion.div>

      <div className="section-divider" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }} />
    </section>
  );
}
