"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "/youtube", label: "YouTube" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const currentActive = onHome ? active : pathname;
  // Section links scroll in place on the home page and navigate to it from other pages
  const hrefFor = (href: string) => (href.startsWith("#") && !onHome ? `/${href}` : href);

  // "Scrolled past 60px" via an observed 1px sentinel: no scroll listener, and no scrollY reads
  // (each read can force a synchronous style/layout pass in the middle of a scroll).
  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Highlight the link for whichever section is crossing the middle of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    if (!href.startsWith("#") || !onHome) return; // let the link navigate
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(href);
  };

  return (
    <>
      <div ref={sentinelRef} aria-hidden style={{ position: "absolute", top: 60, left: 0, width: 1, height: 1, pointerEvents: "none" }} />
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-4 px-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
      >
        <nav className={`nav-pill flex items-center gap-1 px-3 py-2 rounded-2xl w-full max-w-3xl ${scrolled ? "is-scrolled" : ""}`}>
          {/* Logo */}
          <Link
            href="/"
            aria-label="Harsh Gupta — home"
            className="mr-3 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)", border: "1px solid color-mix(in srgb, var(--accent) 25%, transparent)" }}
            onClick={(e) => { if (onHome) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }}
          >
            <span className="font-display font-bold text-sm gradient-text" style={{ fontFamily: "var(--font-display)" }}>HG</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 flex-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={hrefFor(link.href)}
                onClick={(e) => handleNav(e, link.href)}
                aria-current={currentActive === link.href ? "page" : undefined}
                className="relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <span className={`relative z-10 transition-colors duration-200 ${currentActive === link.href ? "text-white" : "text-white/50 hover:text-white"}`}>
                  {link.label}
                </span>
                {currentActive === link.href && (
                  <motion.span layoutId="nav-active" className="absolute inset-0 rounded-lg" style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)", boxShadow: "inset 0 -1px 0 color-mix(in srgb, var(--accent) 60%, transparent)" }} transition={{ type: "spring", stiffness: 350, damping: 30 }} />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={hrefFor("#contact")}
            onClick={(e) => handleNav(e, "#contact")}
            className="btn-primary hidden md:inline-flex ml-auto px-4 py-1.5 rounded-full text-sm font-semibold"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Let&apos;s Talk
          </a>

          {/* Mobile: spacer + hamburger */}
          <div className="flex md:hidden items-center gap-2 ml-auto">
            <a
              href={hrefFor("#contact")}
              onClick={(e) => handleNav(e, "#contact")}
              className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)", border: "1px solid color-mix(in srgb, var(--accent) 30%, transparent)", color: "var(--a-300)", fontFamily: "var(--font-body)" }}
            >
              Talk
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-8 h-8 rounded-lg flex flex-col items-center justify-center gap-1.5"
              style={{ background: "rgba(245,237,225,0.05)", border: "1px solid rgba(245,237,225,0.08)" }}
              aria-label="Toggle menu"
            >
              <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }} className="block w-4 h-px bg-white/60" />
              <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="block w-4 h-px bg-white/60" />
              <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }} className="block w-4 h-px bg-white/60" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-[99] rounded-2xl p-4 flex flex-col gap-1"
            style={{ background: "rgba(16,13,11,0.95)", border: "1px solid rgba(245,237,225,0.08)", backdropFilter: "blur(24px)" }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={hrefFor(link.href)}
                onClick={(e) => handleNav(e, link.href)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                style={{
                  fontFamily: "var(--font-body)",
                  color: currentActive === link.href ? "var(--a-300)" : "rgba(245,237,225,0.6)",
                  background: currentActive === link.href ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
