"use client";
import { useRef } from "react";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";

// Infinite horizontal ticker. The item list is rendered twice so the -50% loop is seamless.
// Stops animating while off-screen so it does not hold a GPU layer.
export default function Marquee({
  items,
  reverse = false,
  className = "",
  itemClassName = "",
  separator = "✦",
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: string;
}) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className={itemClassName}>{item}</span>
          <span className="mx-6 sm:mx-10 text-ember-500/70 text-[0.5em]">{separator}</span>
        </span>
      ))}
    </div>
  );
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  return (
    <div ref={ref} className={`marquee ${reverse ? "marquee-reverse" : ""} ${className}`}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
