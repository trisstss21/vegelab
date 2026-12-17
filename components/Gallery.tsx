"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

const LAYOUT: Record<number, string> = { 0: "col-span-2 sm:row-span-2", 5: "sm:col-span-2", 8: "sm:col-span-2" };

export function Gallery({ photos }: { photos: Photo[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [openNow, setOpenNow] = useState(false);
  const n = photos.length;
  const show = (k: number) => { setI(k); setOpenNow(true); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();
  const step = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!openNow) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const cur = photos[i];
  const btn = "min-h-12 rounded-full border-2 border-paper/60 px-6 text-sm font-semibold uppercase tracking-wider hover:bg-paper hover:text-ink";
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 sm:[grid-auto-rows:14rem]">
        {photos.map((p, k) => (
          <li key={p.src} className={LAYOUT[k] ?? ""}>
            <button type="button" onClick={() => show(k)} className="group relative block overflow-hidden rounded-[22px] aspect-[4/3] h-full w-full overflow-hidden bg-ink sm:aspect-auto">
              <Image src={p.src} alt={p.alt} fill sizes={k === 0 ? "(min-width:640px) 50vw, 100vw" : "(min-width:640px) 25vw, 50vw"} quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="sr-only">Enlarge photo: {p.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} onClose={() => setOpenNow(false)} aria-label="Photo viewer" className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-paper">
        <div className="on-dark flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="flex items-center justify-between px-5 py-4">
            <p className="label">{i + 1} / {n}</p>
            <button type="button" onClick={close} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-paper/60 hover:bg-paper hover:text-ink" autoFocus>
              <span className="sr-only">Close</span>
              <svg width="22" height="22" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 5l16 16M21 5L5 21" /></svg>
            </button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
            {openNow && <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="100vw" quality={90} className="object-contain" />}
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <button type="button" onClick={() => step(-1)} className={btn}>Previous</button>
            <p className="display text-center text-3xl">{cur.caption}</p>
            <button type="button" onClick={() => step(1)} className={btn}>Next</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
