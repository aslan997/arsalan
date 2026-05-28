"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const particles: { x: number; y: number; vx: number; vy: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, alpha: Math.random() * 0.5 + 0.1 });
    }
    let raf: number;
    const draw = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Grid lines
      ctx.strokeStyle = isLight ? "rgba(232,33,10,0.07)" : "rgba(232,33,10,0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
      // Particles
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        const pAlpha = isLight ? p.alpha * 0.7 : p.alpha;
        ctx.fillStyle = `rgba(232,33,10,${pAlpha})`; ctx.fill();
      });
      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x; const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
            const lineAlpha = isLight ? 0.1 * (1 - dist / 120) : 0.08 * (1 - dist / 120);
            ctx.strokeStyle = `rgba(232,33,10,${lineAlpha})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 1 }} />;
}

export default function Hero() {
  const stagger = { animate: { transition: { staggerChildren: 0.1 } } };
  const item = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section id="hero" style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--black)" }}>
      <GridCanvas />

      {/* Right accent geometry — hidden on small screens via .hero-accent */}
      <div className="hero-accent" style={{ position: "absolute", top: 0, right: 0, width: "40vw", height: "100%", zIndex: 2 }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: "100%", height: "100%",
          background: "linear-gradient(135deg, transparent 40%, rgba(232,33,10,0.06) 100%)",
        }} />
        <div style={{
          position: "absolute", top: "20%", right: "8%", width: "1px", height: "60%",
          background: "linear-gradient(to bottom, transparent, var(--red), transparent)",
          opacity: 0.4,
        }} />
        <div style={{
          position: "absolute", top: "50%", right: "15%", transform: "translateY(-50%)",
          width: "180px", height: "180px",
          border: "1px solid var(--red-border)",
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        }} />
        <div style={{
          position: "absolute", top: "50%", right: "15%", transform: "translateY(-50%)",
          width: "120px", height: "120px",
          border: "1px solid var(--red-border-strong)",
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        }} />
      </div>

      {/* Main content */}
      <motion.div style={{ position: "relative", zIndex: 3, padding: "0 8vw" }}>
        <motion.div variants={stagger} initial="initial" animate="animate">
          <motion.div variants={item} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.5rem" }}>
            <div style={{ width: "40px", height: "2px", background: "var(--red)" }} />
            <span className="section-label">Frontend Engineer · 5+ Years</span>
          </motion.div>

          <motion.h1 variants={item} style={{
            fontFamily: "var(--font-barlow)", fontWeight: 800, textTransform: "uppercase",
            lineHeight: 0.9, marginBottom: "1rem",
          }}>
            <span style={{ display: "block", fontSize: "clamp(64px, 11vw, 160px)", color: "var(--white)", letterSpacing: "-0.01em" }}>Muhammad</span>
            <span style={{ display: "block", fontSize: "clamp(64px, 11vw, 160px)", letterSpacing: "-0.01em" }}>
              <span style={{ color: "transparent", WebkitTextStroke: "1.5px var(--gray-dark)" }}>Arsalan</span>
            </span>
            <span style={{ display: "block", fontSize: "clamp(64px, 11vw, 160px)", color: "var(--red)", letterSpacing: "-0.01em" }}>Ishaq</span>
          </motion.h1>

          <motion.p variants={item} style={{
            maxWidth: "480px", fontSize: "15px", lineHeight: 1.7, color: "var(--gray-mid)",
            fontFamily: "var(--font-dm-sans)", marginBottom: "2.5rem", marginTop: "1rem",
          }}>
            Building scalable, high-performance web applications with React.js & Next.js.
            Specialized in real-time features, SSR/SSG, and pixel-perfect UI experiences.
          </motion.p>

          <motion.div variants={item} className="hero-buttons">
            <motion.button
              whileHover={{ scale: 1.03, x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "var(--red)", color: "#F5F0EB", border: "none", cursor: "none",
                padding: "14px 32px", fontSize: "12px", letterSpacing: "0.2em",
                fontFamily: "var(--font-barlow)", fontWeight: 700, textTransform: "uppercase",
                borderRadius: "8px",
                display: "flex", alignItems: "center", gap: "10px",
              }}
            >
              View My Work
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.button>

            <motion.a
              href="mailto:aslanisaq997@gmail.com"
              whileHover={{ scale: 1.03 }}
              style={{
                background: "var(--card-bg)",
                backdropFilter: "blur(var(--card-backdrop))",
                color: "var(--white)", border: "1px solid var(--card-border)",
                padding: "13px 32px", fontSize: "12px", letterSpacing: "0.2em",
                fontFamily: "var(--font-barlow)", fontWeight: 700, textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: "8px",
                display: "flex", alignItems: "center", gap: "10px",
                transition: "background 0.3s, border-color 0.3s",
                boxShadow: "var(--card-shadow)",
              }}
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div variants={item} style={{ display: "flex", gap: "2.5rem", marginTop: "4rem" }}>
            {[["5+", "Years Experience"], ["5", "Companies"], ["10+", "Projects Shipped"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontSize: "clamp(28px, 4vw, 48px)", fontFamily: "var(--font-barlow)", fontWeight: 800, color: "var(--white)", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gray-mid)", marginTop: "4px" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ position: "absolute", bottom: "2rem", left: "8vw", zIndex: 3, display: "flex", alignItems: "center", gap: "12px" }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ width: "1px", height: "48px", background: "linear-gradient(to bottom, var(--red), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
