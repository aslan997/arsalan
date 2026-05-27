"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("aslanisaq997@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    { label: "Email", value: "aslanisaq997@gmail.com", href: "mailto:aslanisaq997@gmail.com", action: copyEmail },
    { label: "Phone", value: "+92 323 531 4150", href: "tel:+923235314150", action: null },
    { label: "LinkedIn", value: "linkedin.com/in/muhammad-arslan-ishaq", href: "https://www.linkedin.com/in/muhammad-arslan-ishaq-81659b155/", action: null },
    { label: "GitHub", value: "github.com/aslan997", href: "https://github.com/aslan997", action: null },
  ];

  return (
    <section id="contact" ref={ref} style={{ padding: "120px 8vw 80px", background: "var(--black)", position: "relative", overflow: "hidden", transition: "background-color 0.3s ease" }}>
      {/* Background geometry */}
      <div style={{ position: "absolute", right: "-5%", bottom: "-10%", width: "500px", height: "500px", border: "1px solid var(--red-surface)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: "2%", bottom: "-5%", width: "300px", height: "300px", border: "1px solid var(--red-border)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1200px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.5rem" }}>
            <div style={{ width: "40px", height: "2px", background: "var(--red)" }} />
            <span className="section-label">Let&apos;s Connect</span>
          </div>
          <h2 style={{ fontSize: "clamp(40px, 6vw, 80px)", fontFamily: "var(--font-barlow)", fontWeight: 800, textTransform: "uppercase", lineHeight: 0.9, marginBottom: "1.5rem", color: "var(--white)" }}>
            Ready to<br />
            Build<br />
            <span style={{ color: "var(--red)" }}>Together?</span>
          </h2>
          <p style={{ fontSize: "15px", color: "var(--gray-mid)", lineHeight: 1.8, fontFamily: "var(--font-dm-sans)", maxWidth: "380px" }}>
            Open to senior frontend roles, contract work, and interesting collaborations. Let&apos;s talk about what we can build.
          </p>

          <motion.a
            href="mailto:aslanisaq997@gmail.com"
            whileHover={{ scale: 1.03, x: 6 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "12px",
              marginTop: "2.5rem",
              padding: "16px 36px",
              background: "var(--red)", color: "#F5F0EB",
              fontSize: "13px", letterSpacing: "0.2em", textTransform: "uppercase",
              fontFamily: "var(--font-barlow)", fontWeight: 700, textDecoration: "none",
              borderRadius: "8px",
            }}
          >
            Send Me a Message
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: "flex", flexDirection: "column", gap: "2px" }}
        >
          {links.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <motion.a
                href={link.href}
                onClick={link.action ? (e) => { e.preventDefault(); link.action!(); } : undefined}
                whileHover={{ x: 4 }}
                style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "1.25rem 1.5rem",
                  background: "var(--card-bg)",
                  backdropFilter: "blur(var(--card-backdrop))",
                  border: "1px solid var(--card-border)",
                  borderRadius: "10px",
                  boxShadow: "var(--card-shadow)",
                  textDecoration: "none", color: "inherit",
                  transition: "background 0.2s, border-color 0.2s",
                  cursor: "none",
                  marginBottom: "0.5rem",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "var(--card-bg-hover)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--red-border)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "var(--card-bg)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--card-border)";
                }}
              >
                <div>
                  <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gray-dark)", fontFamily: "var(--font-dm-mono)", marginBottom: "4px" }}>{link.label}</div>
                  <div style={{ fontSize: "15px", color: "var(--gray-light)", fontFamily: "var(--font-dm-sans)" }}>
                    {link.label === "Email" && copied ? "✓ Copied!" : link.value}
                  </div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2">
                  <path d="M7 17L17 7M7 7h10v10"/>
                </svg>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: "6rem", paddingTop: "2rem", borderTop: "1px solid var(--divider-color)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "20px", height: "20px", background: "var(--red)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
          <span style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-barlow)", fontWeight: 700, color: "var(--gray-mid)" }}>Muhammad Arsalan Ishaq</span>
        </div>
        <span style={{ fontSize: "11px", color: "var(--gray-dark)", fontFamily: "var(--font-dm-mono)" }}>© 2025 · Built with Next.js</span>
      </div>
    </section>
  );
}
