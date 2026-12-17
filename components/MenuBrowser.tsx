"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { DietTag } from "./DietTag";

const money = (n: number) => n.toFixed(2);

function PriceStack({ item }: { item: MenuItem }) {
  return (
    <div className="price text-right leading-tight">
      <p className="text-lg font-extrabold">RM {money(item.price)}</p>
      {item.price2 !== undefined && <p className="mt-0.5 text-xs font-semibold text-muted">{item.price2Label} {money(item.price2)}</p>}
    </div>
  );
}

function Card({ item }: { item: MenuItem }) {
  const real = Boolean(item.img);
  const src = item.img ?? item.photo!;
  return (
    <li className="pop flex flex-col">
      <div className={`relative aspect-[4/3] border-b-[2.5px] border-ink ${real ? "bg-ink" : "bg-butter"}`}>
        <Image
          src={src}
          alt={real ? item.name : ""}
          fill
          sizes="(min-width:1024px) 26rem, (min-width:768px) 45vw, 92vw"
          className={real ? "object-cover" : "object-contain p-7"}
          style={real ? { objectPosition: item.focus } : undefined}
        />
        <span className="display absolute right-3 top-3 rotate-3 rounded-full border-2 border-ink bg-sun px-3 py-1 text-lg shadow-[2px_2px_0_#17150f] price">
          {money(item.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="display text-[1.55rem] leading-[1.02]">{item.name}</h3>
        {item.badge && <p className="mt-1.5 text-sm font-bold text-leaf-dark">{item.badge}</p>}
        {item.note && <p className="mt-1 text-sm text-muted">{item.note}</p>}
        {item.price2 !== undefined && <p className="price mt-1 text-sm font-semibold">{item.price2Label}: RM {money(item.price2)}</p>}
        {item.tags.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-1.5">{item.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
        )}
        <p className="mt-auto pt-3 text-xs font-bold text-muted">{item.code}</p>
      </div>
    </li>
  );
}

function Row({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-start justify-between gap-4 border-b-2 border-dashed border-ink/25 py-3.5">
      <div>
        <h3 className="font-bold leading-snug"><span className="mr-2 text-xs font-semibold text-muted">{item.code}</span>{item.name}</h3>
        {item.note && <p className="text-sm text-muted">{item.note}</p>}
        {item.tags.length > 0 && <p className="mt-1.5 flex flex-wrap gap-1.5">{item.tags.map((t) => <DietTag key={t} tag={t} />)}</p>}
      </div>
      <PriceStack item={item} />
    </li>
  );
}

export function MenuBrowser({ categories, currency }: { categories: MenuCategory[]; currency: string }) {
  const [cat, setCat] = useState("all");
  const [vegan, setVegan] = useState(false);
  const [chef, setChef] = useState(false);

  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (h && categories.some((c) => c.id === h)) setCat(h);
  }, [categories]);

  const pick = (id: string) => {
    setCat(id);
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
  const chip = (on: boolean, tone = "bg-ink text-cream") =>
    `min-h-11 whitespace-nowrap rounded-full border-2 border-ink px-4 text-sm font-extrabold transition-colors ${on ? tone : "bg-white hover:bg-butter"}`;

  return (
    <div>
      <div className="sticky top-[4.25rem] z-30 -mx-5 border-b-[3px] border-ink bg-cream px-5 py-3 sm:mx-0 sm:px-0">
        <div role="group" aria-label="Menu categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" aria-pressed={cat === "all"} className={chip(cat === "all")} onClick={() => pick("all")}>All</button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} className={chip(cat === c.id)} onClick={() => pick(c.id)}>{c.name}</button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button type="button" aria-pressed={vegan} className={chip(vegan, "bg-leaf text-white")} onClick={() => setVegan(!vegan)}>Vegan or vegan option</button>
          <button type="button" aria-pressed={chef} className={chip(chef, "bg-sun text-ink")} onClick={() => setChef(!chef)}>★ Chef’s picks</button>
          <p className="ml-auto text-sm font-bold text-muted" role="status" aria-live="polite">{count} {count === 1 ? "item" : "items"}</p>
        </div>
      </div>

      {shown.length === 0 && <p className="py-20 text-center text-lg text-muted">Nothing matches those filters. Try removing one.</p>}

      {shown.map((c) => {
        const withPhoto = c.items.filter((i) => i.img || i.photo);
        const without = c.items.filter((i) => !i.img && !i.photo);
        return (
          <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-52 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b-[3px] border-ink pb-3">
              <h2 id={`h-${c.id}`} className="display text-5xl sm:text-6xl">{c.name}</h2>
              {c.note && <p className="max-w-md text-sm font-semibold text-muted">{c.note}</p>}
            </div>
            {withPhoto.length > 0 && (
              <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {withPhoto.map((i) => <Card key={i.code} item={i} />)}
              </ul>
            )}
            {without.length > 0 && (
              <>
                {withPhoto.length > 0 && <p className="label mt-10 text-leaf-dark">Also in {c.name}</p>}
                <ul className={`grid md:grid-cols-2 md:gap-x-12 ${withPhoto.length > 0 ? "mt-2" : "mt-4"}`}>
                  {without.map((i) => <Row key={i.code} item={i} />)}
                </ul>
              </>
            )}
          </section>
        );
      })}
      <p className="mt-14 text-sm font-semibold text-muted">Prices in {currency}.</p>
    </div>
  );
}
