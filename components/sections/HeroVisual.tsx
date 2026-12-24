"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const chips = [
  { label: "LangGraph", sub: "multi-agent", pos: "top-[10%] left-[2%]", depth: 38, delay: 1.2, float: "animate-float" },
  { label: "RAG", sub: "300+ page docs", pos: "top-[16%] right-[0%]", depth: -30, delay: 1.35, float: "animate-float-slow" },
  { label: "FastAPI", sub: "async backend", pos: "bottom-[20%] left-[0%]", depth: -24, delay: 1.5, float: "animate-float-slow" },
  { label: "Voice AI", sub: "200+ calls / day", pos: "bottom-[12%] right-[4%]", depth: 32, delay: 1.65, float: "animate-float" },
];

function Chip({ c, mx, my }: { c: (typeof chips)[number]; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * c.depth);
  const y = useTransform(my, (v) => v * c.depth);
  return (
    <motion.div style={{ x, y }} className={`absolute ${c.pos} z-20`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: c.delay, ease }}
      >
        <div className={`${c.float} card px-4 py-2.5 rounded-2xl`} style={{ background: "rgba(20,17,14,0.96)", boxShadow: "0 18px 40px rgba(0,0,0,0.45)" }}>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-ember-500" />
            <span className="text-sm font-semibold text-white/90" style={{ fontFamily: "var(--font-display)" }}>{c.label}</span>
          </div>
          <div className="text-[10.5px] text-white/45 mt-0.5 pl-3.5" style={{ fontFamily: "var(--font-mono)" }}>{c.sub}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Morphing colour blob + rotating type ring + floating stack chips with pointer parallax.
// Pure DOM/CSS: no WebGL, so it is cheap to render and follows the active colour theme.
export default function HeroVisual() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const blobX = useTransform(mx, (v) => v * -18);
  const blobY = useTransform(my, (v) => v * -18);
  const tiltX = useTransform(my, (v) => v * -8);
  const tiltY = useTransform(mx, (v) => v * 8);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY]);

  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: 1000 }}>
      {/* Rings */}
      <div aria-hidden className="absolute aspect-square h-[92%] rounded-full border border-dashed border-white/[0.08] animate-spin-slow" />
      <div aria-hidden className="absolute aspect-square h-[72%] rounded-full border border-ember-500/20 animate-spin-slower">
        <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-ember-500" style={{ boxShadow: "0 0 18px var(--accent)" }} />
        <span className="absolute -bottom-1 left-1/3 w-1.5 h-1.5 rounded-full bg-ochre-400" />
      </div>

      {/* Morphing blob */}
      <motion.div style={{ x: blobX, y: blobY, rotateX: tiltX, rotateY: tiltY }} className="absolute aspect-square h-[46%]">
        <div aria-hidden className="absolute -inset-[30%] rounded-full opacity-60" style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 35%, transparent), transparent)" }} />
        <div
          aria-hidden
          className="blob absolute inset-0"
          style={{ background: "conic-gradient(from 210deg, var(--a-600), var(--accent), var(--accent-2), var(--a-300), var(--a-600))" }}
        />
        <div aria-hidden className="blob absolute inset-[3px] opacity-90" style={{ background: "radial-gradient(circle at 30% 25%, transparent 0%, rgba(14,12,10,0.55) 75%)", animationDelay: "-3s" }} />
      </motion.div>

      {/* Rotating type ring */}
      <svg aria-hidden viewBox="0 0 200 200" className="absolute aspect-square h-[64%] animate-spin-slow" style={{ animationDuration: "28s" }}>
        <defs>
          <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text className="fill-white/60" style={{ fontFamily: "var(--font-mono)", fontSize: 9.2, letterSpacing: "0.32em" }}>
          <textPath href="#ring">AI ENGINEER ✦ BACKEND ✦ AUTOMATION ✦ AGENTS ✦ </textPath>
        </text>
      </svg>

      {/* Monogram */}
      <motion.span
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.9, ease }}
        className="relative z-10 font-display font-extrabold text-[#140f0b] select-none"
        style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.6rem, 6vw, 4.2rem)", letterSpacing: "-0.06em" }}
      >
        HG
      </motion.span>

      {chips.map((c) => <Chip key={c.label} c={c} mx={mx} my={my} />)}
    </div>
  );
}
