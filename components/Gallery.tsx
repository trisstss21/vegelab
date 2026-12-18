"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

const Arrow = ({ d }: { d: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const LEFT = "M15 5l-7 7 7 7";
const RIGHT = "M9 5l7 7-7 7";
const plain = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-leaf text-leaf-dark transition-colors hover:bg-leaf hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-leaf-dark";
const round = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-paper/60 transition-colors hover:bg-paper hover:text-ink";

/** Swipeable photo gallery. Tap a photo to see it full screen. */
export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const row = useRef<HTMLUListElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [openNow, setOpenNow] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });
  const n = photos.length;

  const measure = useCallback(() => {
    const el = row.current;
    if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  const slide = (d: number) => {
    const el = row.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (el && item) el.scrollBy({ left: d * (item.offsetWidth + 16), behavior: "smooth" });
  };

  const show = (k: number) => { setI(k); setOpenNow(true); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();
  const step = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);
  useEffect(() => {
    if (!openNow) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openNow, step]);

  const cur = photos[i];
  return (
    <>
      <div className="wrap mb-8 flex items-end justify-between gap-4">
        <h2 id="gallery" className="display text-5xl text-leaf sm:text-6xl">{title}</h2>
        <div className="hidden gap-3 sm:flex">
          <button type="button" onClick={() => slide(-1)} disabled={edge.start} className={plain}><span className="sr-only">Earlier photos</span><Arrow d={LEFT} /></button>
          <button type="button" onClick={() => slide(1)} disabled={edge.end} className={plain}><span className="sr-only">More photos</span><Arrow d={RIGHT} /></button>
        </div>
      </div>
      <ul ref={row} onScroll={measure} className="scroll-row gallery-row flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5">
        {photos.map((p, k) => (
          <li key={p.src} className="w-[82vw] shrink-0 snap-start sm:w-[34rem] lg:w-[42rem]">
            <button type="button" onClick={() => show(k)} className="group relative block aspect-[3/2] w-full overflow-hidden rounded-[22px] bg-ink text-left">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 42rem, (min-width:640px) 34rem, 82vw" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-char/85 to-transparent px-5 pb-4 pt-14">
                <span className="display block text-[1.7rem] leading-none text-paper">{p.caption}</span>
              </span>
              <span className="sr-only">Enlarge photo</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} onClose={() => setOpenNow(false)} aria-label="Photo viewer" className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-paper">
        <div className="on-dark flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4">
            <p className="label">{i + 1} / {n}</p>
            <button type="button" onClick={close} className={round} autoFocus><span className="sr-only">Close</span><Arrow d="M5 5l14 14M19 5L5 19" /></button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={close}>
            {openNow && <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="100vw" quality={90} className="object-contain" />}
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <button type="button" onClick={() => step(-1)} className={round}><span className="sr-only">Previous photo</span><Arrow d={LEFT} /></button>
            <p className="display text-center text-3xl">{cur.caption}</p>
            <button type="button" onClick={() => step(1)} className={round}><span className="sr-only">Next photo</span><Arrow d={RIGHT} /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
