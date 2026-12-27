"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { DietTag } from "./DietTag";
import { Spin } from "./Spin";

/** The round plate that spins for each category. Drinks have none. */
const PLATE: Record<string, string> = { appetizers: "/images/plates/A4.webp", breakfast: "/images/plates/B1.webp", pancakes: "/images/plates/C3.webp", steak: "/images/plates/steak.webp", pasta: "/images/plates/P3.webp", rice: "/images/plates/R5.webp", burgers: "/images/plates/burger.webp", pizza: "/images/plates/pizza.webp", sides: "/images/plates/D8.webp", desserts: "/images/cakes/wheel-v2.webp" };

const money = (n: number) => n.toFixed(2);

const CHIP: Record<string, string> = {
  Regular: "bg-panel text-ink",
  Large: "bg-[#e3d7f4] text-[#5b2a91]",
  Hot: "bg-[#f8d7c4] text-[#8a3412]",
  Cold: "bg-[#cfe3f7] text-[#1b4f8a]",
  Vegan: "bg-leaf text-white",
};
const codes = (i: MenuItem) => (i.veganCode ? `${i.code} · Vegan ${i.veganCode}` : i.code);

function PriceStack({ item }: { item: MenuItem }) {
  return (
    <div className="price shrink-0 text-right leading-tight">
      {item.price2 === undefined ? (
        <p className="display text-[1.7rem] leading-none text-leaf">RM {money(item.price)}</p>
      ) : (
        <dl className="grid grid-cols-[auto_auto] items-center justify-end gap-x-2.5 gap-y-1">
          {[[item.priceLabel ?? "Regular", item.price], [item.price2Label ?? "", item.price2]].map(([label, price]) => (
            <div key={label} className="contents">
              <dt className={`rounded-full px-2.5 py-0.5 text-center text-xs font-bold ${CHIP[label as string] ?? CHIP.Regular}`}>{label}</dt>
              <dd className="display text-[1.5rem] leading-none text-leaf">RM {money(price as number)}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function Card({ item }: { item: MenuItem }) {
  const real = Boolean(item.card ?? item.img);
  const src = item.card ?? item.img ?? item.photo!;
  return (
    <li className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_1px_0_var(--color-line),0_0_0_1px_var(--color-line)]">
      <div className={`relative aspect-square bg-panel`}>
        <Image
          src={src}
          alt={real ? item.name : ""}
          fill
          sizes="(min-width:1024px) 26rem, (min-width:768px) 45vw, 92vw"
          className={real ? "object-cover" : "object-contain p-7"}
          style={real && !item.card ? { objectPosition: item.focus } : undefined}
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-[1.7rem] leading-none text-forest">{item.name}</h3>
          <PriceStack item={item} />
        </div>
        {item.badge && <p className="mt-1 text-sm font-semibold text-leaf-dark">{item.badge}</p>}
        {item.note && <p className="mt-1 text-sm text-muted">{item.note}</p>}
        {item.tags.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-1.5">{item.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
        )}
        <p className="mt-auto pt-3 text-xs text-muted">{codes(item)}</p>
      </div>
    </li>
  );
}

function Row({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-start justify-between gap-4 border-b border-line py-4">
      <div>
        <h3 className="font-bold leading-snug text-forest"><span className="mr-2 text-xs font-medium text-muted">{codes(item)}</span>{item.name}</h3>
        {item.note && <p className="text-sm text-muted">{item.note}</p>}
        {item.tags.length > 0 && <p className="mt-1.5 flex flex-wrap gap-1.5">{item.tags.map((t) => <DietTag key={t} tag={t} />)}</p>}
      </div>
      <PriceStack item={item} />
    </li>
  );
}

export function MenuBrowser({ categories, currency, children }: { categories: MenuCategory[]; currency: string; children?: ReactNode }) {
  const [plate, setPlate] = useState({ id: "pasta", turn: 0 });
  const spinTo = (id: string) => { const next = PLATE[id] ? id : "pasta"; setPlate((p) => (p.id === next ? p : { id: next, turn: p.turn + 360 })); };
  const [cat, setCat] = useState("all");
  const [vegan, setVegan] = useState(false);
  const [chef, setChef] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  /** Puts the filter bar right under the header with the first dishes below it. */
  const toTop = () => {
    if (!box.current) return;
    const header = document.querySelector("header")?.offsetHeight ?? 0;
    window.scrollTo({ top: box.current.getBoundingClientRect().top + window.scrollY - header, behavior: "instant" });
  };

  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (!h || !categories.some((c) => c.id === h)) return;
    setCat(h);
    // The browser jumps to where the section was in the full list, so line the page up again once it is filtered.
    const timers = [50, 300].map((ms) => setTimeout(toTop, ms));
    return () => timers.forEach(clearTimeout);
  }, [categories]);

  const pick = (id: string) => {
    setCat(id);
    spinTo(id);
    if (box.current && box.current.getBoundingClientRect().top < 0) toTop();
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
  };

  const shown = useMemo(() => categories
    .filter((c) => cat === "all" || c.id === cat)
    .map((c) => ({
      ...c,
      items: c.items.filter((i) =>
        (!vegan || i.tags.includes("V") || i.tags.includes("VO")) && (!chef || i.tags.includes("C"))),
    }))
    .filter((c) => c.items.length > 0), [categories, cat, vegan, chef]);

  const count = shown.reduce((s, c) => s + c.items.length, 0);
  const chip = (on: boolean) =>
    `min-h-11 whitespace-nowrap rounded-full border-2 px-5 text-sm font-bold transition-colors ${on ? "border-leaf bg-leaf text-white" : "border-leaf/30 bg-white text-leaf-dark hover:border-leaf"}`;

  return (
    <>
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 pb-8 md:gap-x-12 md:pb-10">
      <div className="contents sm:block">{children}</div>
      <button type="button" aria-label="Spin to another dish" onClick={() => { const ids = Object.keys(PLATE); spinTo(ids[(ids.indexOf(plate.id) + 1) % ids.length]); }}
        className="menu-plate relative col-start-2 row-start-1 aspect-square w-[clamp(6.6rem,32vw,9rem)] rounded-full sm:w-[15rem] lg:w-[21rem]">
        <span className="menu-plate-turn absolute inset-0 block" style={{ transform: `rotate(${plate.turn}deg)` }}>
          {Object.entries(PLATE).map(([id, src]) => <Image key={id} src={src} alt="" fill loading="eager" sizes="21rem" className={`object-contain transition-opacity duration-300 ${plate.id === id ? "opacity-100" : "opacity-0"}`} />)}
        </span>
      </button>
    </div>
    <div ref={box}>
      <div className="sticky top-[var(--header)] z-30 -mx-5 border-b border-line bg-paper/95 px-5 py-3 backdrop-blur sm:mx-0 sm:px-0">
        <div role="group" aria-label="Menu categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" aria-pressed={cat === "all"} className={chip(cat === "all")} onClick={() => pick("all")}>All</button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} className={chip(cat === c.id)} onMouseEnter={() => spinTo(c.id)} onClick={() => pick(c.id)}>{c.name}</button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-3">
          <span className="label text-muted">Show only</span>
          {[
            { on: vegan, set: () => setVegan(!vegan), text: "Vegan" },
            { on: chef, set: () => setChef(!chef), text: "Chef’s picks" },
          ].map((f) => (
            <button key={f.text} type="button" role="switch" aria-checked={f.on} onClick={f.set}
              className={`flex min-h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors ${f.on ? "border-forest bg-forest text-paper" : "border-line bg-white text-ink hover:border-forest"}`}>
              <span aria-hidden="true" className={`flex h-[1.15rem] w-[1.15rem] items-center justify-center rounded-[4px] border ${f.on ? "border-bright bg-bright text-forest" : "border-muted/60 bg-white"}`}>
                {f.on && <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5l2.5 2.5 4.5-5.5" /></svg>}
              </span>
              {f.text}
            </button>
          ))}
          <p className="ml-auto text-sm text-muted" role="status" aria-live="polite">{count} {count === 1 ? "item" : "items"}</p>
        </div>
      </div>

      {shown.length === 0 && <p className="py-20 text-center text-muted">Nothing matches those filters. Try removing one.</p>}

      {shown.map((c) => {
        const withPhoto = c.items.filter((i) => i.card || i.img || i.photo);
        const without = c.items.filter((i) => !i.card && !i.img && !i.photo);
        return (
          <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-56 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b-2 border-leaf pb-3">
              <div className="flex items-center gap-4">
                {PLATE[c.id] && <Spin rate={0.35} className="h-[4.75rem] w-[4.75rem] shrink-0 sm:h-28 sm:w-28"><Image src={PLATE[c.id]} alt="" fill sizes="7rem" className="object-contain" /></Spin>}
                <h2 id={`h-${c.id}`} className="display text-5xl text-leaf sm:text-6xl">{c.name}</h2>
              </div>
              {c.note && <p className="max-w-md text-sm text-muted">{c.note}</p>}
            </div>
            {withPhoto.length > 0 && (
              <ul className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {withPhoto.map((i) => <Card key={i.code} item={i} />)}
              </ul>
            )}
            {without.length > 0 && (
              <>
                {withPhoto.length > 0 && <p className="label mt-10 text-muted">Also in {c.name}</p>}
                <ul className={`grid md:grid-cols-2 md:gap-x-12 ${withPhoto.length > 0 ? "mt-1" : "mt-3"}`}>
                  {without.map((i) => <Row key={i.code} item={i} />)}
                </ul>
              </>
            )}
          </section>
        );
      })}
      <p className="mt-14 text-sm text-muted">Prices in {currency}.</p>
    </div>
    </>
  );
}
