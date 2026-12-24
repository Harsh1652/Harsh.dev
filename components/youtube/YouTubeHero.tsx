"use client";
import { useRef } from "react";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { YouTubeIcon } from "@/components/ui/BrandIcons";
import Magnetic from "@/components/ui/Magnetic";
import Marquee from "@/components/ui/Marquee";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export type HeroThumb = { src: string; title: string; href: string; ep: number; duration: string };

// Words rise out of a mask one after another
function Words({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.24em]">
          <motion.span
            className={`inline-block ${className}`}
            initial={{ y: "110%", rotate: 6 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1, delay: delay + i * 0.08, ease }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </>
  );
}

// Latest video revealed by a one-time curtain wipe, with the next two episodes sliding in below.
// CSS keyframes on transform/opacity only (see .reveal-* in globals.css): no pointer tracking, nothing loops.
function FeaturedReveal({ thumbs }: { thumbs: HeroThumb[] }) {
  const [latest, ...rest] = thumbs;
  if (!latest) return null;
  return (
    <div className="relative">
      <Link href={latest.href} className="group block" aria-label={`Watch: ${latest.title}`}>
        <div className="reveal-frame yt-thumb relative rounded-2xl overflow-hidden border border-white/10" style={{ aspectRatio: "16 / 9" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={latest.src} alt="" loading="eager" className="reveal-img absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(14,12,10,0.8), transparent 50%)" }} />
          <span className="reveal-late play-btn absolute inset-0 m-auto w-14 h-14 rounded-full flex items-center justify-center text-white transition-transform duration-500 group-hover:scale-110" aria-hidden>
            <Play size={20} fill="currentColor" />
          </span>
          <span className="reveal-late absolute bottom-3 right-3 px-2 py-1 rounded-md text-[11px] tabular-nums text-white/90" style={{ fontFamily: "var(--font-mono)", background: "rgba(0,0,0,0.6)" }}>
            {latest.duration}
          </span>
          {/* Curtain: an accent panel that slides away to uncover the thumbnail */}
          <span aria-hidden className="reveal-curtain absolute inset-0 bg-ember-500" />
        </div>
        <div className="reveal-caption mt-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] text-white/50 mb-1.5" style={{ fontFamily: "var(--font-mono)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e11d2a]" />
              Latest upload · EP {String(latest.ep).padStart(2, "0")}
            </div>
            <p className="font-semibold text-lg leading-snug text-white/90 group-hover:text-white transition-colors" style={{ fontFamily: "var(--font-display)" }}>
              {latest.title}
            </p>
          </div>
          <ArrowUpRight size={20} className="flex-shrink-0 mt-6 text-ember-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>

      {rest.length > 0 && (
        <ul className="mt-5 border-t border-white/[0.08]">
          {rest.slice(0, 2).map((t, i) => (
            <li key={t.href} className="reveal-row border-b border-white/[0.08]" style={{ animationDelay: `${1.15 + i * 0.12}s` }}>
              <Link href={t.href} className="group flex items-center gap-4 py-3">
                <span className="text-[11px] text-ember-300 w-10 flex-shrink-0" style={{ fontFamily: "var(--font-mono)" }}>EP {String(t.ep).padStart(2, "0")}</span>
                <span className="flex-1 text-sm text-white/65 group-hover:text-white transition-colors line-clamp-1">{t.title}</span>
                <span className="text-[11px] text-white/35 tabular-nums" style={{ fontFamily: "var(--font-mono)" }}>{t.duration}</span>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-ember-300 transition-[color,transform] duration-300 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function YouTubeHero({
  channel,
  author,
  thumbs,
  topics,
}: {
  channel: { name: string; handle: string; url: string; subscribeUrl: string };
  author: string;
  thumbs: HeroThumb[];
  topics: string[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  usePauseOffscreen(rootRef);
  return (
    <div ref={rootRef} className="relative aurora-bg grid-bg overflow-hidden">
      <div aria-hidden className="glow-orb top-[5%] left-[-10%] w-[560px] h-[560px] animate-drift-a" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 70%)" }} />
      <div aria-hidden className="glow-orb bottom-[-10%] right-[5%] w-[480px] h-[480px] animate-drift-b" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent-2) 9%, transparent) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-8 items-center" style={{ perspective: 1200 }}>
        <div>
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center gap-2 text-xs text-white/40 mb-8"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <Link href="/" className="link-underline hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-ember-300" aria-current="page">YouTube</span>
          </motion.nav>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="section-label">{channel.name} on YouTube</span>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.4, ease }} className="w-10 h-px bg-ember-500/50 origin-left" />
          </motion.div>
          <h1 className="font-extrabold max-w-4xl" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3.9vw, 3.4rem)", lineHeight: 1.02, letterSpacing: "-0.035em" }}>
            <span aria-hidden>
              <Words text="How modern AI systems" delay={0.15} />
              <br className="hidden sm:block" />
              <Words text="actually work" delay={0.5} className="gradient-text" />
            </span>
            <span className="sr-only">How modern AI systems actually work</span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease }}
            className="section-lead mt-6 max-w-xl"
          >
            Short, visual breakdowns of the architecture and infrastructure behind modern AI — by {author}. Every video here comes with chapters, key takeaways and a full transcript.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease }}
            className="flex flex-wrap items-center gap-3 mt-8"
          >
            <Magnetic>
              <a href={channel.subscribeUrl} target="_blank" rel="noopener noreferrer" className="yt-sub relative overflow-hidden inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white" style={{ background: "#e11d2a" }}>
                <YouTubeIcon size={17} /> Subscribe to {channel.handle}
              </a>
            </Magnetic>
            <Magnetic>
              <a href={channel.url} target="_blank" rel="noopener noreferrer" className="btn-ghost px-5 py-3 rounded-full text-sm font-semibold">
                Visit the channel <ArrowUpRight size={15} className="btn-arrow" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="relative w-full max-w-[560px] mx-auto lg:mr-0">
          <FeaturedReveal thumbs={thumbs} />
        </div>
      </div>

      {/* Topic ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="relative z-10 border-y border-white/[0.07] py-4 bg-[rgba(14,12,10,0.6)]"
      >
        <Marquee items={topics} itemClassName="text-sm uppercase tracking-[0.18em] text-white/50 whitespace-nowrap" />
      </motion.div>
    </div>
  );
}
