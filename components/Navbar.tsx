"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) { el.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); setActive(id); }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "0 2rem",
          background: scrolled ? "rgba(14,12,11,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(232,33,10,0.15)" : "none",
          transition: "all 0.4s ease",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: "64px",
        }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div style={{
            width: "32px", height: "32px",
            background: "var(--red)",
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }} />
          <span style={{ fontFamily: "var(--font-barlow)", fontWeight: 700, fontSize: "18px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            MAI
          </span>
        </motion.div>

        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {links.map((link) => (
            <motion.button
              key={link}
              onClick={() => scrollTo(link)}
              whileHover={{ y: -1 }}
              style={{
                background: "none", border: "none", cursor: "none",
                fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase",
                fontFamily: "var(--font-dm-sans)", fontWeight: 500,
                color: active === link ? "var(--red)" : "var(--gray-light)",
                transition: "color 0.2s",
                padding: "4px 0",
                borderBottom: active === link ? "1.5px solid var(--red)" : "1.5px solid transparent",
              }}
            >
              {link}
            </motion.button>
          ))}
          <motion.a
            href="mailto:aslanisaq997@gmail.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "8px 20px",
              background: "var(--red)",
              color: "var(--white)",
              fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
              fontFamily: "var(--font-barlow)", fontWeight: 700,
              textDecoration: "none",
              clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)",
            }}
          >
            Hire Me
          </motion.a>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed", inset: 0, zIndex: 99,
              background: "rgba(14,12,11,0.97)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "2.5rem",
            }}
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => scrollTo(link)}
                style={{
                  background: "none", border: "none", cursor: "none",
                  fontSize: "48px", fontFamily: "var(--font-barlow)", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.05em",
                  color: "var(--white)",
                }}
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
