"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import Magnetic from "@/components/ui/Magnetic";
import Marquee from "@/components/ui/Marquee";

import HeroVisual from "./HeroVisual";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const roles = [
  "Building Agentic AI",
  "Production RAG Systems",
  "Multi-Agent Workflows",
  "Automation Platforms",
  "Backend Architectures",
];

const ticker = ["Agentic AI", "LangGraph", "Production RAG", "FastAPI", "Multi-Agent Systems", "Voice AI", "Document Intelligence", "Next.js"];

function RotatingRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      // no point animating the tagline once the hero is scrolled away or the tab is hidden
      if (document.hidden || window.scrollY > window.innerHeight) return;
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="h-7 overflow-hidden relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="absolute inset-0 flex items-center text-sm"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="text-ember-500">↳</span>
          <span className="ml-2 text-white/70">{roles[index]}</span>
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// Each letter rises out of a mask, staggered — the headline "assembles" itself.
function SplitWord({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`split-line ${className}`} aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 8 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{ duration: 1.1, delay: delay + i * 0.045, ease }}
          style={{ transformOrigin: "0% 100%" }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.7 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export default function Hero({ active = true }: { active?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  usePauseOffscreen(sectionRef);


  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden aurora-bg grid-bg">
      <div aria-hidden className="glow-orb top-[10%] left-[8%] w-[420px] sm:w-[640px] h-[420px] sm:h-[640px] animate-drift-a" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 70%)" }} />
      <div aria-hidden className="glow-orb bottom-[8%] right-[10%] w-[360px] sm:w-[540px] h-[360px] sm:h-[540px] animate-drift-b" style={{ background: "radial-gradient(circle, rgba(214,162,78,0.09) 0%, transparent 70%)" }} />
      <div aria-hidden className="glow-orb top-[35%] right-[25%] w-[420px] h-[420px] hidden sm:block animate-drift-c" style={{ background: "radial-gradient(circle, rgba(163,177,138,0.06) 0%, transparent 70%)" }} />

      <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 pb-10 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-6 items-center">
        {/* Left */}
        {/* Parallax-out on scroll is a CSS scroll-driven animation (.hero-parallax-*): it runs on the compositor, no JS per frame */}
        <div className="hero-parallax-copy flex flex-col gap-5 pt-4 lg:pt-0">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="contents">
            <motion.div variants={itemVariants}>
              <span
                className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs border"
                style={{ background: "rgba(163,177,138,0.08)", borderColor: "rgba(163,177,138,0.25)", color: "#bfcaa6", fontFamily: "var(--font-mono)" }}
              >
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-sage-400 animate-ping opacity-60" />
                  <span className="relative w-2 h-2 rounded-full bg-sage-400" />
                </span>
                Available for projects
              </span>
            </motion.div>
          </motion.div>

          <h1
            className="font-display font-extrabold leading-[0.92] tracking-tight"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 10.5vw, 5.6rem)", letterSpacing: "-0.045em" }}
          >
            <SplitWord text="Harsh" delay={0.25} />
            <span className="flex items-end gap-4">
              <SplitWord text="Gupta" delay={0.45} className="gradient-text" />
              <motion.span
                aria-hidden
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, delay: 1.0, ease }}
                className="mb-[0.18em] inline-block w-[0.22em] h-[0.22em] rounded-full bg-ember-500"
              />
            </span>
            <span className="sr-only">Harsh Gupta — AI &amp; Backend Engineer building production AI systems</span>
          </h1>

          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-5">
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="h-px w-10 bg-ember-500/60" />
              <p className="text-lg sm:text-xl font-semibold text-white/85" style={{ fontFamily: "var(--font-display)" }}>
                AI &amp; Backend Engineer
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <RotatingRole />
            </motion.div>

            <motion.p variants={itemVariants} className="text-[15px] sm:text-base text-white/60 leading-relaxed max-w-lg" style={{ fontFamily: "var(--font-body)" }}>
              I build production-ready AI systems that automate complex business workflows.
              From multi-agent architectures to enterprise document intelligence, I focus on
              scalable backend engineering powered by LLMs.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
              <Magnetic>
                <a href="#projects" onClick={(e) => scrollTo(e, "#projects")} className="btn-primary px-5 py-3 rounded-full text-sm font-semibold" style={{ fontFamily: "var(--font-body)" }}>
                  View Projects <ArrowUpRight size={16} className="btn-arrow" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href={site.resumeUrl} target="_blank" className="btn-ghost px-5 py-3 rounded-full text-sm font-semibold" style={{ fontFamily: "var(--font-body)" }}>
                  Resume <ArrowUpRight size={16} className="btn-arrow" />
                </a>
              </Magnetic>
              <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className="link-underline px-2 py-3 text-sm font-semibold text-ember-300" style={{ fontFamily: "var(--font-body)" }}>
                Let&apos;s Talk
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-5 pt-1">
              {[{ label: "GitHub", href: site.socials.github }, { label: "LinkedIn", href: site.socials.linkedin }, { label: "YouTube", href: "/youtube" }, { label: "Email", href: `mailto:${site.email}` }].map((s) => (
                <a key={s.label} href={s.href} {...(s.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="link-underline text-xs text-white/45 hover:text-white" style={{ fontFamily: "var(--font-mono)" }}>
                  {s.label}
                </a>
              ))}
              <div className="flex-1 h-px bg-white/10" />
            </motion.div>
          </motion.div>
        </div>

        {/* Right — visual */}
        <div className="hero-parallax-visual relative h-[340px] sm:h-[440px] lg:h-[560px] w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.5, ease }}
            className="absolute inset-0"
          >
            {active && <HeroVisual />}
          </motion.div>
        </div>
      </div>

      {/* Skills ticker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4, ease }}
        className="relative z-10 border-y border-white/[0.07] py-4 bg-[rgba(14,12,10,0.6)]"
      >
        <Marquee
          items={ticker}
          itemClassName="text-sm sm:text-base uppercase tracking-[0.18em] text-white/55 whitespace-nowrap"
        />
      </motion.div>
    </section>
  );
}
