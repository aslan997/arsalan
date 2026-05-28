"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    if (saved) setTheme(saved);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) { el.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); setActive(id); }
  };

  const ThemeBtn = () => (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label="Toggle theme"
      type="button"
      style={{
        background: "var(--card-bg)",
        backdropFilter: "blur(var(--card-backdrop))",
        border: "1px solid var(--card-border)",
        borderRadius: "8px",
        boxShadow: "var(--card-shadow)",
        padding: "7px 9px",
        cursor: "none",
        color: "var(--gray-light)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "background 0.25s, border-color 0.25s",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
          transition={{ duration: 0.2 }}
          style={{ display: "flex" }}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "0 2rem",
          background: scrolled ? "var(--nav-bg-scrolled)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--divider-color)" : "none",
          transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div style={{
            width: "32px", height: "32px",
            background: "var(--red)",
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }} />
          <span style={{ fontFamily: "var(--font-barlow)", fontWeight: 700, fontSize: "18px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--white)" }}>
            MAI
          </span>
        </motion.div>

        {/* Desktop nav */}
        <div className="nav-desktop">
          {links.map((link) => (
            <motion.button
              key={link}
              type="button"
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
          <ThemeBtn />
          <motion.a
            href="mailto:aslanisaq997@gmail.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "8px 20px",
              background: "var(--red)",
              color: "#F5F0EB",
              fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
              fontFamily: "var(--font-barlow)", fontWeight: 700,
              textDecoration: "none",
              borderRadius: "6px",
            }}
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile right cluster: theme + hamburger */}
        <div className="nav-mobile">
          <ThemeBtn />
          <button
            type="button"
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed", inset: 0, zIndex: 99,
              background: "var(--black)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "2rem",
            }}
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                type="button"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => scrollTo(link)}
                style={{
                  background: "none", border: "none", cursor: "none",
                  fontSize: "clamp(36px, 10vw, 56px)",
                  fontFamily: "var(--font-barlow)", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.05em",
                  color: "var(--white)",
                }}
              >
                {link}
              </motion.button>
            ))}
            <motion.a
              href="mailto:aslanisaq997@gmail.com"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                marginTop: "1rem",
                padding: "12px 32px",
                background: "var(--red)",
                color: "#F5F0EB",
                fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase",
                fontFamily: "var(--font-barlow)", fontWeight: 700,
                textDecoration: "none", borderRadius: "8px",
              }}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
