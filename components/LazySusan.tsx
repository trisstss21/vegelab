"use client";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "./Button";
import { calm } from "./Spin";

export type SusanDish = { name: string; price: string; note: string; img: string };

/** A restaurant turntable. The dish names swipe sideways, and that swipe turns the table. */
export function LazySusan({ dishes, title }: { dishes: SusanDish[]; title: string }) {
  const row = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const n = dishes.length;
  const turn = () => { if (row.current) disc.current?.style.setProperty("--a", String(row.current.scrollLeft / row.current.clientWidth)); };
  const go = (d: number) => {
    const el = row.current;
    if (el) el.scrollTo({ left: ((Math.round(el.scrollLeft / el.clientWidth) + d + n) % n) * el.clientWidth, behavior: calm() ? "auto" : "smooth" });
  };
  return (
    <section className="susan on-dark bg-forest text-paper" aria-labelledby="susan">
      <h2 id="susan" className="display absolute inset-x-0 top-14 text-center text-5xl text-bright sm:text-6xl md:top-16">{title}</h2>
      <div ref={disc} className="susan-disc" aria-hidden="true">
        {Array.from({ length: n + 4 }, (_, j) => (
          <div key={j} className="susan-plate" style={{ "--k": j - 2 } as React.CSSProperties}>
            <Image src={dishes[(j - 2 + n) % n].img} alt="" fill sizes="27rem" className="object-contain" />
          </div>
        ))}
      </div>
      <div ref={row} onScroll={turn} tabIndex={0} role="region" aria-label="Dishes. Swipe, or use the arrow keys, to turn the table" className="susan-row"
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } }}>
        {dishes.map((d) => (
          <article key={d.name}>
            <h3 className="display text-[2.6rem] text-paper sm:text-6xl">{d.name}</h3>
            <p className="display mt-3 text-3xl text-gold">{d.price}</p>
            <p className="mt-2 min-h-6 text-paper/80">{d.note}</p>
          </article>
        ))}
      </div>
      {[["Previous dish", -1, "M15 5l-7 7 7 7"], ["Next dish", 1, "M9 5l7 7-7 7"]].map(([label, d, path]) => (
        <button key={label} type="button" onClick={() => go(d as number)} className={`susan-btn ${d === 1 ? "next" : "prev"} hover:bg-paper hover:text-forest`}>
          <span className="sr-only">{label}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path as string} /></svg>
        </button>
      ))}
      <div className="relative pb-16 text-center"><Button href="/menu" size="lg">See full menu</Button></div>
    </section>
  );
}
