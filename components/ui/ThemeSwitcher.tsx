"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/theme";

export const themes = [
  { id: "ember", name: "Ember", a: "#e2734a", b: "#d6a24e" },
  { id: "saffron", name: "Saffron", a: "#e0a63a", b: "#c8664a" },
  { id: "moss", name: "Moss", a: "#9db36a", b: "#d8b86a" },
  { id: "rosewood", name: "Rosewood", a: "#d4787a", b: "#e0a77c" },
  { id: "crimson", name: "Crimson", a: "#dc4a3d", b: "#e8a25a" },
  { id: "bone", name: "Bone", a: "#e3d2b3", b: "#a89d8e" },
] as const;


export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>("ember");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrent(document.documentElement.dataset.theme || "ember");
  }, []);

  // Close when clicking anywhere else
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const pick = (id: string) => {
    // Cross-fade the whole page into the new palette
    const root = document.documentElement;
    root.classList.add("theme-transition");
    root.dataset.theme = id;
    window.setTimeout(() => root.classList.remove("theme-transition"), 650);
    try { localStorage.setItem(STORAGE_KEY, id); } catch {}
    setCurrent(id);
  };

  const active = themes.find((t) => t.id === current) ?? themes[0];

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-[150] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label="Colour theme"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="origin-bottom-right rounded-2xl p-3 w-56"
            style={{ background: "rgba(20,17,14,0.98)", border: "1px solid var(--border-bright)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
          >
            <p className="px-1 pb-2 text-[10px] uppercase tracking-[0.2em] text-white/40" style={{ fontFamily: "var(--font-mono)" }}>Colour theme</p>
            <div className="grid grid-cols-1 gap-1">
              {themes.map((t, i) => (
                <motion.button
                  key={t.id}
                  role="option"
                  aria-selected={current === t.id}
                  onClick={() => pick(t.id)}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                  className="flex items-center gap-3 px-2 py-2 rounded-xl text-left text-sm transition-colors hover:bg-white/[0.06]"
                  style={{ fontFamily: "var(--font-body)", background: current === t.id ? "rgba(245,237,225,0.07)" : undefined }}
                >
                  <span className="relative w-6 h-6 rounded-full flex-shrink-0 overflow-hidden" style={{ background: `linear-gradient(135deg, ${t.a} 50%, ${t.b} 50%)` }} />
                  <span className={current === t.id ? "text-white" : "text-white/65"}>{t.name}</span>
                  {current === t.id && <motion.span layoutId="theme-check" className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: t.a }} />}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Change colour theme"
        data-cursor-label="theme"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: "rgba(20,17,14,0.9)", border: "1px solid var(--border-bright)", boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }}
      >
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-6 h-6 rounded-full"
          style={{ background: `conic-gradient(${active.a} 0 50%, ${active.b} 50% 100%)` }}
        />
      </motion.button>
    </div>
  );
}
