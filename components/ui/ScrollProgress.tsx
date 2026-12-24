"use client";
import { useEffect, useRef } from "react";

// Where scroll-driven CSS animations are supported, the bar is driven by `animation-timeline: scroll(root)`
// (see .scroll-progress in globals.css) and runs on the compositor with no JS at all.
// Elsewhere it falls back to a passive scroll listener that writes one transform per frame.
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="scroll-progress fixed top-0 left-0 right-0 z-[200] h-[2px] origin-left"
      style={{ transform: "scaleX(0)", background: "linear-gradient(90deg, var(--a-600), var(--accent), var(--accent-2))" }}
    />
  );
}
