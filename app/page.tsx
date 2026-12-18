import Image from "next/image";
import Link from "next/link";
import { ActionTiles, PrimaryActions, cakeEnquiryLink } from "@/components/ActionLinks";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { OpenStatus } from "@/components/OpenStatus";
import { clock, findItem, getMenu, getSite, money } from "@/lib/content";
import { GALLERY, PHOTOS } from "@/lib/photos";
import type { MenuItem } from "@/lib/types";

export const revalidate = 300;

function StripCard({ item, cat }: { item: MenuItem; cat: string }) {
  const name = item.name.replace(/, Black Pepper Sauce/, "").replace("Plant-Based Chicken Chop Chezzy Tomato Rice", "Chezzy Tomato Rice");
  return (
    <li className="w-[16.5rem] shrink-0 snap-start sm:w-[19rem]">
      <Link href={`/menu#${cat}`} className="group block">
        <span className="relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-char">
          <Image src={item.img!} alt={item.name} fill sizes="19rem" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: item.focus }} />
        </span>
        <span className="display mt-3 block text-[1.7rem] leading-none text-paper">{name}</span>
        <span className="price mt-1 block text-gold">RM {money(item.price)}</span>
      </Link>
    </li>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-leaf text-white" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
    </span>
  );
}

export default async function Home() {
  const [site, menu] = await Promise.all([getSite(), getMenu()]);
  const dishCount = menu.categories.filter((c) => c.kind === "food").reduce((n, c) => n + c.items.length, 0);
  const get = (c: string) => findItem(menu, c)!;
  const cakes = ["F1", "F2", "F5", "F7"].map((c) => findItem(menu, c)).filter(Boolean) as MenuItem[];
  const picks: [string, string][] = [["Z3", "pizza"], ["E3", "burgers"], ["P3", "pasta"], ["R8", "rice"], ["M1", "steak"], ["R2", "rice"], ["A4", "appetizers"], ["M3", "steak"]];
  const catIcons = menu.categories.filter((c) => c.kind === "food").map((c) => ({ c, it: c.items.find((i) => i.photo) })).filter((x) => x.it);
  const why = [
    { t: "No onion, no garlic", d: "In every single dish, always.", i: "M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8" },
    { t: "Vegan options", d: "Many dishes can be made vegan.", i: "M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19c3-5 6-8 10-10" },
    { t: "Western and local", d: `${dishCount} dishes and cakes, from pizza and pasta to nasi padang.`, i: "M7 3v7a2 2 0 004 0V3M9 12v9M17 3c-2 1-3 4-3 7h3v11" },
    { t: "Fresh ingredients", d: "Every dish is freshly prepared in our kitchen.", i: "M12 21c-4-3-7-7-5-11 2-1 4 0 5 2 1-2 3-3 5-2 2 4-1 8-5 11zM12 12c0-4 1-7 4-9" },
    { t: "Sauces from scratch", d: "We make our own, without additives.", i: "M5 11h14l-1.5 8a2 2 0 01-2 2h-7a2 2 0 01-2-2zM3 11h18M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4" },
    { t: "Baked in-house", d: "Cakes made fresh at the café.", i: "M4 20h16M5 20v-6h14v6M5 14c0-2 2-3 3.5-3s2-1 3.5-1 2 1 3.5 1S19 12 19 14M12 10V6" },
  ];

  return (
    <>
      <JsonLd site={site} />

      <section className="on-dark relative isolate overflow-hidden bg-char text-paper">
        <div className="absolute inset-x-0 top-0 -z-10 h-[44%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[62%]">
          <Image src="/images/photos/blt-burger-hero-v2.webp" alt={PHOTOS.burger.alt} fill priority quality={90} sizes="(min-width:1024px) 62vw, 100vw" className="object-cover object-[50%_60%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-char/40 via-transparent to-transparent lg:from-char lg:via-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-char via-char/10 to-transparent lg:hidden" />
        </div>
        <div className="wrap flex min-h-[60rem] flex-col justify-end py-14 lg:min-h-[40rem] lg:justify-center lg:py-20">
          <p className="label rise text-bright">Vegetarian café · Cheras, Kuala Lumpur</p>
          <h1 className="display rise rise-2 mt-4 max-w-[11ch] text-[4.6rem] text-paper sm:text-[6.5rem] lg:text-[8.5rem]">Vegetarian food you’d order anyway.</h1>
          <p className="rise rise-3 mt-6 max-w-md text-lg leading-relaxed text-paper/85">
            Pizza, pasta, burgers, rice plates and cakes baked in-house. No onion or garlic in any dish.
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
            <Button href={site.links.reserve} size="lg">Reserve a Table</Button>
            <Button href={site.links.order} variant="outline-light" size="lg">Order Online</Button>
            <Button href="/menu" variant="outline-light" size="lg">Explore Our Menu</Button>
          </div>
          <p className="rise rise-3 mt-6 text-sm text-paper/80"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="why">
        <h2 id="why" className="display mx-auto max-w-4xl text-center text-[3.2rem] text-leaf sm:text-7xl lg:text-[5.5rem]">Vegelab = vegetarian you’ll actually crave</h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w) => (
            <li key={w.t} className="on-dark flex flex-col gap-4 rounded-[22px] bg-forest p-6 text-paper">
              <Icon d={w.i} />
              <h3 className="display text-[1.9rem] leading-none">{w.t}</h3>
              <p className="text-sm text-paper/80">{w.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 md:pb-24" aria-labelledby="cats">
        <h2 id="cats" className="display text-center text-[3.2rem] text-leaf sm:text-7xl">Our menu</h2>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-8 sm:gap-x-6">
          {catIcons.map(({ c, it }) => (
            <li key={c.id} className="w-[6rem] sm:w-[8rem]">
              <Link href={c.id === "desserts" ? "/cakes" : `/menu#${c.id}`} className="group flex flex-col items-center gap-3 text-center">
                <span className="relative block h-24 w-24 overflow-hidden rounded-full bg-white shadow-[0_0_0_1px_var(--color-line)] transition-transform group-hover:scale-105 sm:h-28 sm:w-28">
                  <Image src={it!.photo!} alt="" fill sizes="7rem" className="object-contain p-2.5" />
                </span>
                <span className="text-sm font-bold text-leaf-dark">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center"><Button href="/menu" size="lg">Explore Our Menu</Button></div>
      </section>

      <section className="on-dark bg-forest py-16 text-paper md:py-24" aria-labelledby="picks">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="picks" className="display text-[3.2rem] text-bright sm:text-7xl">Start here</h2>
            <Link href="/menu" className="text-sm font-bold underline underline-offset-4">Full menu</Link>
          </div>
          <ul className="scroll-row -mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4">
            {picks.map(([c, cat]) => <StripCard key={c} item={get(c)} cat={cat} />)}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="cakes">
        <div className="wrap">
          <h2 id="cakes" className="display text-center text-[3.2rem] text-leaf sm:text-7xl lg:text-[5.5rem]">Cakes, baked here</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-muted">
            Cheesecakes, carrot cake and dark chocolate by the slice. Eggless and vegan cakes too. Whole cakes and party packs on pre-order.
          </p>
          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cakes.map((c) => (
              <li key={c.code} className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_var(--color-line)]">
                <div className="relative aspect-square bg-panel">
                  <Image src={c.card ?? c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className={c.card ? "object-cover" : "object-contain p-8"} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="display text-[1.7rem] leading-none text-forest">{c.name}</h3>
                  {c.badge && <p className="mt-2 text-sm font-semibold text-leaf-dark">{c.badge}</p>}
                  <p className="display mt-auto pt-3 text-[1.7rem] text-leaf">RM {money(c.price)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/cakes" size="lg">See all cakes</Button>
            <Button href={cakeEnquiryLink(site)} variant="outline" size="lg">Enquire About Whole Cakes</Button>
          </div>
        </div>
      </section>

      <section className="wrap pb-16 md:pb-24" aria-labelledby="gallery">
        <h2 id="gallery" className="display mb-10 text-center text-[3.2rem] text-leaf sm:text-7xl">What’s on the table</h2>
        <Gallery photos={GALLERY} />
      </section>

      <section className="wrap pb-16 md:pb-24" aria-label="What would you like to do">
        <ActionTiles site={site} />
      </section>

      <section className="on-dark bg-forest text-paper">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <p className="display text-6xl text-gold">{site.rating.value}<span className="text-2xl text-paper/70"> / 5</span></p>
          <p className="max-w-md text-paper/85">Rated {site.rating.value} on {site.rating.source} by {site.rating.count.toLocaleString("en-MY")} reviewers. Read what they said on Google Maps.</p>
          <Button href={site.links.googleMaps} variant="outline-light">Read reviews on Google</Button>
        </div>
      </section>

      <section className="on-dark bg-char text-paper">
        <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h2 className="display text-[4rem] text-bright sm:text-7xl">Come hungry.</h2>
            <address className="mt-6 not-italic text-lg leading-relaxed text-paper/85">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-4 text-paper/85"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.links.directions}>Get directions</Button>
              <Button href={site.whatsapp} variant="outline-light">WhatsApp us</Button>
            </div>
          </div>
          <table className="w-full self-start text-sm">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {site.hours.map((h) => (
                <tr key={h.day} className="border-b border-paper/15">
                  <th scope="row" className="py-3 text-left font-medium">{h.day}</th>
                  <td className="price py-3 text-right text-paper/85">{h.closed ? "Closed" : `${clock(h.open!)} – ${clock(h.close!)}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
