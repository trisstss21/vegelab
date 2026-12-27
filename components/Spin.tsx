"use client";
import { useEffect, useRef, type ReactNode } from "react";

export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Turns whatever is inside as the page scrolls. rate = degrees per pixel. */
export function Spin({ children, rate = 0.12, className = "" }: { children: ReactNode; rate?: number; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (calm()) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const box = el.current?.parentElement?.getBoundingClientRect();
      if (el.current && box && box.top < innerHeight + 200 && box.bottom > -200) el.current.style.transform = `rotate(${(box.top - innerHeight / 2) * rate}deg)`;
    };
    const ask = () => { raf ||= requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", ask, { passive: true });
    return () => { removeEventListener("scroll", ask); cancelAnimationFrame(raf); };
  }, [rate]);
  return <div className={className}><div ref={el} className="relative h-full w-full will-change-transform">{children}</div></div>;
}
