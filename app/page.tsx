import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ActionTiles, PrimaryActions, cakeEnquiryLink } from "@/components/ActionLinks";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { Marquee } from "@/components/Marquee";
import { OpenStatus } from "@/components/OpenStatus";
import { Sticker } from "@/components/Sticker";
import { findItem, getMenu, getSite, money } from "@/lib/content";
import { GALLERY, PHOTOS } from "@/lib/photos";
import type { MenuItem } from "@/lib/types";

export const revalidate = 300;
const scallop = (from: string, to: string) => ({ "--from": `var(--color-${from})`, "--to": `var(--color-${to})` }) as CSSProperties;

function PickCard({ item, cat, className = "", big = false }: { item: MenuItem; cat: string; className?: string; big?: boolean }) {
  return (
    <li className={className}>
      <Link href={`/menu#${cat}`} className="pop group flex h-full flex-col transition-transform hover:-translate-y-1">
        <div className={`relative border-b-[2.5px] border-ink bg-ink ${big ? "min-h-[20rem] flex-1" : "aspect-[4/3]"}`}>
          <Image src={item.img!} alt={item.name} fill sizes={big ? "(min-width:1024px) 55vw, 95vw" : "(min-width:1024px) 40vw, 95vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" style={{ objectPosition: item.focus }} />
        </div>
        <div className="flex items-center justify-between gap-4 p-4">
          <h3 className={`display ${big ? "text-4xl" : "text-2xl"} leading-none`}>{item.name.replace(/, Black Pepper Sauce/, "").replace("Plant-Based Chicken Chop Chezzy Tomato Rice", "Chezzy Tomato Rice")}</h3>
          <span className="price display shrink-0 rounded-full border-2 border-ink bg-sun px-3 py-1 text-lg">{money(item.price)}</span>
        </div>
      </Link>
    </li>
  );
}

export default async function Home() {
  const [site, menu] = await Promise.all([getSite(), getMenu()]);
  const dishCount = menu.categories.filter((c) => c.kind === "food").reduce((n, c) => n + c.items.length, 0);
  const get = (c: string) => findItem(menu, c)!;
  const cakes = ["F1", "F2", "F3", "F5"].map((c) => findItem(menu, c)).filter(Boolean) as MenuItem[];

  return (
    <>
      <JsonLd site={site} />

      <section className="border-b-[3px] border-ink bg-sun">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-16">
          <div>
            <p className="label rise">Vegetarian café · Cheras, Kuala Lumpur</p>
            <h1 className="display rise rise-2 mt-4 text-[3.5rem] sm:text-[5.2rem] lg:text-[6.4rem]">Vegetarian food you’d order anyway.</h1>
            <p className="rise rise-3 mt-6 max-w-lg text-lg font-medium leading-relaxed sm:text-xl">
              Pizza, pasta, burgers, rice plates and cakes baked in-house. Every dish is made without onion or garlic.
            </p>
            <div className="rise rise-3 mt-8"><PrimaryActions site={site} size="md" /></div>
            <p className="rise rise-3 mt-6 text-sm font-bold"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
          </div>
          <div className="rise rise-2 relative">
            <div className="pop relative aspect-[4/3] rotate-1 bg-ink">
              <Image src={PHOTOS.star.src} alt={PHOTOS.star.alt} fill priority sizes="(min-width:1024px) 48vw, 95vw" className="object-cover" />
            </div>
            <Sticker className="absolute -left-3 -top-6 sm:-left-8" tone="leaf">No onion<br />No garlic</Sticker>
            <Sticker className="absolute -bottom-6 right-2 rotate-6 sm:-right-5" tone="ink">100% veggie</Sticker>
          </div>
        </div>
      </section>

      <Marquee items={["No onion", "No garlic", "Vegetarian", "Vegan options", "Cakes baked in-house", "Cheras, KL"]} />

      <section className="wrap py-14 md:py-20" aria-label="What would you like to do">
        <ActionTiles site={site} />
      </section>

      <section className="wrap grid gap-12 pb-20 md:grid-cols-[1.25fr_1fr] md:items-center md:pb-28">
        <div>
          <p className="label text-leaf-dark">Since {site.opened}</p>
          <h2 className="display mt-3 text-5xl sm:text-7xl">Lacto-ovo vegetarian, with plenty of vegan options.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Western and Asian dishes, thin-crust pizza, and a cake counter. You don’t need to be vegetarian to enjoy it, you just need to be hungry.
          </p>
        </div>
        <dl className="grid gap-4">
          {[
            [`${dishCount}`, "dishes and cakes on the menu", "bg-butter", "-rotate-1"],
            ["0", "onion or garlic, in any dish", "bg-leaf text-white", "rotate-1"],
            ["Baked", "in-house, every cake", "bg-white", "-rotate-1"],
          ].map(([a, b, tone, rot]) => (
            <div key={b} className={`pop flex items-center justify-between gap-6 px-6 py-4 ${tone} ${rot}`}>
              <dt className="display text-5xl">{a}</dt>
              <dd className="text-right font-bold">{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y-[3px] border-ink bg-butter py-16 md:py-24" aria-labelledby="picks">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label text-leaf-dark">Chef’s picks</p>
              <h2 id="picks" className="display mt-2 text-5xl sm:text-7xl">Start here</h2>
            </div>
            <Button href="/menu" variant="ink">Full menu</Button>
          </div>
          <ul className="grid gap-6 lg:grid-cols-12">
            <PickCard item={get("Z3")} cat="pizza" big className="lg:col-span-7 lg:row-span-2" />
            <PickCard item={get("E3")} cat="burgers" className="lg:col-span-5" />
            <PickCard item={get("P3")} cat="pasta" className="lg:col-span-5" />
            <PickCard item={get("R8")} cat="rice" className="lg:col-span-6" />
            <PickCard item={get("M1")} cat="steak" className="lg:col-span-6" />
          </ul>
        </div>
      </section>

      <div className="scallop" style={scallop("butter", "leaf")} aria-hidden="true" />
      <section className="on-leaf bg-leaf pb-16 pt-10 text-white md:pb-24" aria-labelledby="cakes">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="label text-sun">Cake counter</p>
              <h2 id="cakes" className="display mt-2 text-5xl sm:text-7xl">Cakes, baked here.</h2>
            </div>
            <p className="max-w-md text-lg md:justify-self-end">
              Cheesecakes, carrot, red velvet and dark chocolate by the slice. Eggless and vegan cakes too. Whole cakes and party packs on pre-order.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cakes.map((c) => (
              <li key={c.code} className="pop flex flex-col text-ink">
                <div className="relative aspect-square border-b-[2.5px] border-ink bg-butter">
                  <Image src={c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-contain p-8" />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="display text-2xl leading-[1.02]">{c.name}</h3>
                  {c.badge && <p className="mt-1.5 text-sm font-bold text-leaf-dark">{c.badge}</p>}
                  <p className="price mt-auto pt-3 font-extrabold">RM {money(c.price)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/cakes" variant="sun">See all cakes</Button>
            <Button href={cakeEnquiryLink(site)} variant="paper">Enquire about whole cakes</Button>
          </div>
        </div>
      </section>
      <div className="scallop" style={scallop("leaf", "cream")} aria-hidden="true" />

      <section className="wrap py-16 md:py-24" aria-labelledby="gallery">
        <div className="mb-10">
          <p className="label text-leaf-dark">From our kitchen</p>
          <h2 id="gallery" className="display mt-2 text-5xl sm:text-7xl">What’s on the table</h2>
        </div>
        <Gallery photos={GALLERY} />
      </section>

      <section className="border-y-[3px] border-ink bg-sun py-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="display text-6xl">{site.rating.value}<span className="text-3xl"> / 5</span></p>
          <p className="max-w-md font-semibold">Rated {site.rating.value} on {site.rating.source} by {site.rating.count.toLocaleString("en-MY")} reviewers. Read what they said on Google Maps.</p>
          <Button href={site.links.googleMaps} variant="ink">Read reviews on Google</Button>
        </div>
      </section>

      <section className="on-dark bg-ink text-cream">
        <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="label text-sun">Visit</p>
            <h2 className="display mt-2 text-6xl sm:text-8xl">Come hungry.</h2>
            <address className="mt-6 not-italic text-lg leading-relaxed text-cream/85">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-4 font-bold text-sun"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.links.directions} variant="sun">Get directions</Button>
              <Button href={site.whatsapp} variant="paper">WhatsApp us</Button>
            </div>
          </div>
          <table className="w-full self-start">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {site.hours.map((h) => (
                <tr key={h.day} className="border-b-2 border-dashed border-cream/25">
                  <th scope="row" className="py-3.5 text-left text-lg font-bold">{h.day}</th>
                  <td className="price py-3.5 text-right text-lg text-cream/85">{h.closed ? "Closed" : `${h.open} – ${h.close}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
