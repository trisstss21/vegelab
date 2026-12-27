"use client";
import { useState } from "react";
import data from "@/content/functions.json";

type Choice = { choose: string; options: string[] };
const MENUS = data.menus as { name: string; price: number; count: string; sections: { name: string; items: (string | Choice)[] }[] }[];
const nice = (d: string) => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); };
const field = "mt-1.5 block min-h-12 w-full rounded-[12px] border-2 border-paper/30 bg-paper px-4 text-base text-ink";

export function FunctionPlanner({ whatsapp }: { whatsapp: string }) {
  const [menu, setMenu] = useState(0);
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [occasion, setOccasion] = useState("");
  const [area, setArea] = useState("");
  const m = MENUS[menu];
  const chosen = m.sections.flatMap((s) => s.items).filter((i): i is Choice => typeof i !== "string").map((i) => ({ label: i.choose, value: picks[`${menu}-${i.choose}`] })).filter((i) => i.value);
  const lines = [
    `Hi Vegelab, I'd like to ask about ${m.name} for a function.`,
    occasion && `Occasion: ${occasion}`, date && `Date: ${nice(date)}`, guests && `Guests: ${guests}`, area && `Area: ${area}`,
    ...chosen.map((c) => `${c.label}: ${c.value}`),
  ].filter(Boolean) as string[];
  const go = (i: number) => { setMenu(i); document.getElementById("plan")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  return (
    <>
      <section className="wrap py-16 md:py-24" aria-labelledby="menus">
        <h2 id="menus" className="display scroll-mt-[calc(var(--header)+2rem)] text-center text-[3.2rem] text-leaf sm:text-7xl">Two menus to share</h2>
        <p className="mx-auto mt-4 max-w-lg text-center text-lg text-muted">Everything listed is included. Where there’s a choice, tap the one you want.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {MENUS.map((f, s) => (
            <article key={f.name} className="flex flex-col rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] sm:p-8">
              <div className="flex items-end justify-between gap-4 border-b-2 border-leaf pb-5">
                <div><h3 className="display text-5xl text-forest">{f.name}</h3><p className="mt-1 text-sm text-muted">{f.count}</p></div>
                <p className="text-right"><span className="text-sm text-muted">From</span> <span className="display block text-5xl text-leaf">RM {f.price}</span><span className="text-sm text-muted">per person</span></p>
              </div>
              {f.sections.map((sec) => (
                <div key={sec.name} className="mt-6">
                  <h4 className="display text-[1.7rem] text-leaf-dark">{sec.name}</h4>
                  <ul className="mt-2">
                    {sec.items.map((it) => typeof it === "string" ? <li key={it} className="border-b border-line py-2.5">{it}</li> : (
                      <li key={it.choose} className="border-b border-line py-3">
                        <fieldset>
                          <legend className="font-bold text-forest">{it.choose} <span className="font-normal text-muted">(choose one)</span></legend>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {it.options.map((o) => {
                              const k = `${s}-${it.choose}`;
                              return (
                                <label key={o} className="relative cursor-pointer">
                                  <input type="radio" name={k} value={o} checked={picks[k] === o} onChange={() => { setPicks({ ...picks, [k]: o }); setMenu(s); }} className="peer sr-only" />
                                  <span className="flex min-h-11 items-center rounded-full border-2 border-leaf px-4 text-[0.95rem] font-semibold text-leaf-dark transition-colors peer-checked:bg-leaf peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf">{o}</span>
                                </label>
                              );
                            })}
                          </div>
                        </fieldset>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="mt-auto pt-8"><button type="button" onClick={() => go(s)} className="min-h-14 w-full rounded-full border-2 border-leaf bg-leaf px-9 font-bold tracking-wide text-white transition-colors hover:border-leaf-dark hover:bg-leaf-dark">Continue with {f.name}</button></div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">All dishes are vegetarian, with no onion or garlic. Tell us about allergies or vegan guests when you message.</p>
      </section>
      <section id="plan" className="on-dark scroll-mt-[var(--header)] bg-forest text-paper" aria-labelledby="plan-h">
        <div className="wrap grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 id="plan-h" className="display text-5xl text-bright sm:text-6xl">Tell us about your function</h2>
            <p className="mt-4 max-w-md text-paper/80">Fill in what you know. We’ll confirm the menu, price and details with you on WhatsApp.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold" htmlFor="fn-menu">Menu<select id="fn-menu" className={field} value={menu} onChange={(e) => setMenu(Number(e.target.value))}>{MENUS.map((f, i) => <option key={f.name} value={i}>{f.name}</option>)}</select></label>
              <label className="text-sm font-semibold" htmlFor="fn-occ">Occasion<select id="fn-occ" className={field} value={occasion} onChange={(e) => setOccasion(e.target.value)}><option value="">Choose one</option>{data.occasions.map((o) => <option key={o}>{o}</option>)}</select></label>
              <label className="text-sm font-semibold" htmlFor="fn-pax">Number of guests<input id="fn-pax" type="number" min="1" inputMode="numeric" className={field} value={guests} onChange={(e) => setGuests(e.target.value)} /></label>
              <label className="text-sm font-semibold" htmlFor="fn-date">Date<input id="fn-date" type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} /></label>
              <label className="text-sm font-semibold sm:col-span-2" htmlFor="fn-area">Area<input id="fn-area" type="text" placeholder="For example, Cheras" className={field} value={area} onChange={(e) => setArea(e.target.value)} /></label>
            </div>
          </div>
          <div className="self-end">
            <p className="text-sm font-semibold">Your message</p>
            <div className="mt-1.5 min-h-56 rounded-[22px] rounded-tr-none bg-paper p-6 text-ink" aria-live="polite">{lines.map((l) => <p key={l} className="leading-relaxed [overflow-wrap:anywhere]">{l}</p>)}</div>
            <a href={`${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-14 items-center justify-center rounded-full bg-leaf px-9 text-center font-bold tracking-wide text-white transition-colors hover:bg-leaf-dark">Send on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
