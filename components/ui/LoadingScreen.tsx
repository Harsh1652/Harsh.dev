"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete: () => void;
}

const ease = [0.76, 0, 0.24, 1] as [number, number, number, number];
const words = ["Agents", "Retrieval", "Automation", "Systems"];

export default function LoadingScreen({ onComplete }: Props) {
  const [done, setDone] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [progress, setProgress] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    // Returning within the same session (e.g. back from /youtube): don't replay the intro
    let seen = false;
    try { seen = sessionStorage.getItem("intro-seen") === "1"; sessionStorage.setItem("intro-seen", "1"); } catch {}
    if (seen) {
      setSkipped(true);
      setDone(true);
      onComplete();
      return;
    }

    // Eased count-up: fast at first, settling into 100
    const duration = 1900;
    const start = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      setWord(Math.min(words.length - 1, Math.floor(t * words.length)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { setDone(true); setTimeout(onComplete, 700); }, 250);
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#0b0908] px-6 sm:px-12 py-8 sm:py-10 overflow-hidden"
          exit={skipped ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: skipped ? 0.15 : 0.9, ease }}
        >
          <div className="grain" aria-hidden style={{ position: "absolute" }} />

          {/* Top row */}
          <div className="relative flex items-center justify-between text-xs text-white/40" style={{ fontFamily: "var(--font-mono)" }}>
            <motion.span initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              Harsh Gupta — Portfolio
            </motion.span>
            <motion.span initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              AI &amp; Backend Engineer
            </motion.span>
          </div>

          {/* Centre: rotating word */}
          <div className="relative flex items-center justify-center">
            <div className="h-[1.1em] overflow-hidden font-display font-extrabold text-white/90" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 7vw, 4.5rem)", letterSpacing: "-0.03em" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={word}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="leading-[1.1]"
                >
                  {words[word]}<span className="text-ember-500">.</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom: counter + bar */}
          <div className="relative">
            <div className="flex items-end justify-between">
              <span className="text-xs text-white/35 pb-3" style={{ fontFamily: "var(--font-mono)" }}>Loading experience</span>
              <span className="font-display font-extrabold leading-none tabular-nums text-ember-500" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(4rem, 16vw, 11rem)", letterSpacing: "-0.05em" }}>
                {progress}
              </span>
            </div>
            <div className="mt-4 h-px w-full bg-white/10 overflow-hidden">
              <div className="h-full bg-ember-500 origin-left" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
