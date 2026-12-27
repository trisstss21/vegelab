"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Button } from "./Button";
import { calm } from "./Spin";

const PLATES = ["P3", "P6", "A4", "R5", "A7", "P5", "M3", "B1", "A6", "steak", "C3", "A8", "P7", "D8", "R2", "M2", "A2", "B2", "P2", "S4", "A5", "B3"];
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 1 - (1 - x) ** 3;

/** One plate in the middle, then more slide in until the table is full. Plays by itself once, when it comes into view. */
export function PartyTable() {
  const track = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const one = useRef<HTMLParagraphElement>(null);
  const many = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = track.current!, p = pin.current!, plates = [...p.querySelectorAll<HTMLElement>(".party-plate")], still = calm();
    let slots: number[][] = [], size = 0, raf = 0, at = still ? 1 : 0, start = 0;
    const measure = () => {
      const w = p.clientWidth, h = p.clientHeight, wide = w > h, cols = wide ? 7 : 4, rows = wide ? 4 : 7;
      slots = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        if (wide ? (y === 1 || y === 2) && x > 0 && x < 6 : y > 1 && y < 5) continue;
        slots.push([((x + 0.5 + (y % 2 ? 0.22 : -0.22)) / cols - 0.5) * w * 1.12, ((y + 0.5) / rows - 0.5) * h * (wide ? 1.12 : 1.2)]);
      }
      slots.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
      size = wide ? Math.min(h * 0.38, w * 0.2) : Math.min(w * 0.4, h * 0.2);
      p.style.setProperty("--q", `${size}px`);
    };
    const paint = () => {
      const w = p.clientWidth, h = p.clientHeight;
      const big = Math.min(h * 0.54, w * 0.72) / size;
      plates.forEach((el, i) => {
        const s = slots[i];
        el.style.display = s ? "" : "none";
        if (!s) return;
        const e = ease(clamp(i ? (at - i * 0.022) / 0.5 : at / 0.5)), out = Math.hypot(w, h) * 0.5 * (1 - e), a = Math.atan2(s[1], s[0]);
        const x = i ? s[0] + Math.cos(a) * out : s[0] * e, y = i ? s[1] + Math.sin(a) * out : s[1] * e - h * 0.12 * (1 - e);
        el.style.transform = `translate(${x}px,${y}px) scale(${i ? 1 : big + (1 - big) * e})`;
        (el.firstElementChild as HTMLElement).style.transform = `rotate(${(1 - e) * (i ? 200 : -120)}deg)`;
      });
      one.current!.style.opacity = String(1 - clamp(at / 0.18));
      const b = clamp((at - 0.3) / 0.3);
      many.current!.style.opacity = String(b);
      many.current!.style.visibility = b ? "visible" : "hidden";
    };
    // Hold on the single plate for a moment, then fill the table.
    const HOLD = 450, FILL = 1700;
    const play = (now: number) => {
      start ||= now;
      at = clamp((now - start - HOLD) / FILL);
      paint();
      raf = at < 1 ? requestAnimationFrame(play) : 0;
    };
    const resize = () => { measure(); paint(); };
    measure(); paint();
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting && !start && !still) { seen.disconnect(); raf = requestAnimationFrame(play); } }, { threshold: 0.45 });
    seen.observe(t);
    addEventListener("resize", resize);
    return () => { seen.disconnect(); removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={track} className="party on-dark bg-forest text-paper" aria-label="Functions at Vegelab">
      <div ref={pin} className="party-pin">
        {PLATES.map((n) => <div key={n} className="party-plate" aria-hidden="true"><div className="relative h-full w-full"><Image src={`/images/plates/${n}.webp`} alt="" fill loading="eager" sizes="20rem" className="object-contain" /></div></div>)}
        <p ref={one} className="display z-10 self-end px-5 pb-[7svh] text-balance text-center text-6xl [grid-area:1/1] sm:text-8xl">One plate is lunch</p>
        <div ref={many} className="party-text z-10 px-5 text-center [grid-area:1/1]">
          <h2 className="display mx-auto max-w-[6em] text-balance text-[3.4rem] sm:text-7xl xl:max-w-[9em] xl:text-8xl">A table of them is a party</h2>
          <p className="mx-auto mt-4 max-w-sm text-balance text-lg text-paper/85">Starters, mains, cakes and drinks, all to share.</p>
          <Button href="#menus" size="lg" className="mt-6">See the menus</Button>
        </div>
      </div>
    </section>
  );
}
