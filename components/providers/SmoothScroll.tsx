"use client";
import { useEffect, createContext, useContext } from "react";

// Native scrolling. The page used Lenis (JS-driven smooth scroll) before, but that moves the page
// from the main thread on every frame, so any busy frame became a visible scroll stutter.
// Native scrolling runs on the compositor thread and stays smooth even while JS is busy.
// The stop/start API is kept for the modals that lock the page behind them.

const lock = () => { document.documentElement.style.overflow = "hidden"; };
const unlock = () => { document.documentElement.style.overflow = ""; };

const ScrollLockContext = createContext<{ stop: () => void; start: () => void }>({ stop: lock, start: unlock });

export function useLenis() {
  return useContext(ScrollLockContext);
}

export default function SmoothScroll({ children, paused = false }: { children: React.ReactNode; paused?: boolean }) {
  // Hold scrolling while an overlay (e.g. the loading screen) covers the page
  useEffect(() => {
    if (paused) lock();
    else unlock();
    return unlock;
  }, [paused]);

  return (
    <ScrollLockContext.Provider value={{ stop: lock, start: unlock }}>
      {children}
    </ScrollLockContext.Provider>
  );
}
