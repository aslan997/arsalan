"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const traits = [
  { icon: "⚡", label: "Performance", desc: "Obsessed with load times, bundle sizes, and fluid 60fps interactions." },
  { icon: "🏗", label: "Architecture", desc: "Clean, scalable frontend systems built to last and easy to extend." },
  { icon: "🔴", label: "Real-Time", desc: "WebSocket-powered live features — messaging, dashboards, updates." },
  { icon: "🎨", label: "UI/UX", desc: "Pixel-perfect interfaces that delight users and drive engagement." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} style={{ padding: "var(--pad-v) var(--pad-h)", position: "relative", background: "var(--black)", transition: "background-color 0.3s ease" }}>
      <div style={{ position: "absolute", left: 0, top: "50%", width: "3px", height: "40%", background: "var(--red)", transform: "translateY(-50%)", opacity: 0.6 }} />

      <div style={{ display: "grid", gridTemplateColumns: "var(--grid-halves)", gap: "var(--gap-halves)", alignItems: "center", maxWidth: "1200px" }}>
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.5rem" }}>
            <div style={{ width: "40px", height: "2px", background: "var(--red)" }} />
            <span className="section-label">About Me</span>
          </div>

          <h2 style={{ fontSize: "clamp(40px, 5vw, 72px)", lineHeight: 0.95, marginBottom: "1.5rem", fontFamily: "var(--font-barlow)", textTransform: "uppercase", fontWeight: 800, color: "var(--white)" }}>
            Building the<br />
            <span style={{ color: "var(--red)" }}>Future</span><br />
            of the Web
          </h2>

          <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-mid)", marginBottom: "1.25rem", fontFamily: "var(--font-dm-sans)" }}>
            I&apos;m a Senior Frontend Engineer based in Pakistan with 5+ years of experience turning complex problems into elegant, high-performance web applications. My specialty lies in React.js and Next.js ecosystems, where I architect solutions that scale.
          </p>
          <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--gray-mid)", fontFamily: "var(--font-dm-sans)" }}>
            From real-time WebSocket dashboards to SSR-optimized storefronts, I bring a deep technical toolkit paired with genuine product intuition. Every line of code I write prioritizes user experience.
          </p>

          <div style={{ marginTop: "2.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <div style={{ padding: "12px 24px", border: "1px solid var(--red-border-strong)", borderRadius: "8px", background: "var(--card-bg)", backdropFilter: "blur(var(--card-backdrop))", boxShadow: "var(--card-shadow)" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "var(--gray-mid)", textTransform: "uppercase", fontFamily: "var(--font-dm-mono)" }}>Location</div>
              <div style={{ fontSize: "14px", fontWeight: 500, marginTop: "4px", color: "var(--white)" }}>Rawalpindi, Pakistan</div>
            </div>
            <div style={{ padding: "12px 24px", border: "1px solid var(--red-border-strong)", borderRadius: "8px", background: "var(--card-bg)", backdropFilter: "blur(var(--card-backdrop))", boxShadow: "var(--card-shadow)" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "var(--gray-mid)", textTransform: "uppercase", fontFamily: "var(--font-dm-mono)" }}>Education</div>
              <div style={{ fontSize: "14px", fontWeight: 500, marginTop: "4px", color: "var(--white)" }}>BSCS — Bahria University</div>
            </div>
          </div>
        </motion.div>

        {/* Right: trait cards */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" as const }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
        >
          {traits.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: "easeOut" as const }}
              whileHover={{ y: -4 }}
              style={{
                padding: "1.5rem",
                background: "var(--card-bg)",
                backdropFilter: "blur(var(--card-backdrop))",
                border: "1px solid var(--card-border)",
                borderRadius: "12px",
                boxShadow: "var(--card-shadow)",
                transition: "border-color 0.3s, box-shadow 0.3s",
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: "0.75rem" }}>{t.icon}</div>
              <div style={{ fontSize: "14px", fontFamily: "var(--font-barlow)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem", color: "var(--white)" }}>{t.label}</div>
              <div style={{ fontSize: "13px", color: "var(--gray-mid)", lineHeight: 1.6 }}>{t.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
