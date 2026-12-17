import Image from "next/image";
import Link from "next/link";
import { ActionTiles, PrimaryActions, cakeEnquiryLink } from "@/components/ActionLinks";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { OpenStatus } from "@/components/OpenStatus";
import { findItem, getMenu, getSite, money } from "@/lib/content";
import { GALLERY, PHOTOS } from "@/lib/photos";
import type { MenuItem } from "@/lib/types";

export const revalidate = 300;

function PickCard({ item, cat, className = "", big = false }: { item: MenuItem; cat: string; className?: string; big?: boolean }) {
  const name = item.name.replace(/, Black Pepper Sauce/, "").replace("Plant-Based Chicken Chop Chezzy Tomato Rice", "Chezzy Tomato Rice");
  return (
    <li className={className}>
      <Link href={`/menu#${cat}`} className="group flex h-full flex-col">
        <div className={`relative overflow-hidden rounded-[3px] bg-char ${big ? "min-h-[20rem] flex-1" : "aspect-[4/3]"}`}>
          <Image src={item.img!} alt={item.name} fill sizes={big ? "(min-width:1024px) 55vw, 95vw" : "(min-width:1024px) 40vw, 95vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" style={{ objectPosition: item.focus }} />
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold group-hover:underline">{name}</h3>
          <span className="price text-muted">RM {money(item.price)}</span>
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

      <section>
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="label rise text-accent">Vegetarian café · Cheras, Kuala Lumpur</p>
            <h1 className="display rise rise-2 mt-5 text-[3.4rem] sm:text-7xl lg:text-[5.6rem]">Vegetarian food you’d order anyway.</h1>
            <p className="rise rise-3 mt-6 max-w-md text-lg leading-relaxed text-muted">
              Pizza, pasta, burgers, rice plates and cakes baked in-house. Every dish is made without onion or garlic.
            </p>
            <div className="rise rise-3 mt-8"><PrimaryActions site={site} /></div>
            <p className="rise rise-3 mt-6 text-sm text-muted"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
          </div>
          <div className="rise rise-2 relative aspect-[4/3] overflow-hidden rounded-[3px] bg-char">
            <Image src={PHOTOS.star.src} alt={PHOTOS.star.alt} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="wrap pb-16 md:pb-24" aria-label="What would you like to do">
        <ActionTiles site={site} />
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-10 py-16 md:grid-cols-[1.3fr_1fr] md:gap-20 md:py-24">
          <div>
            <p className="label text-accent">Since {site.opened}</p>
            <h2 className="display mt-4 text-5xl sm:text-6xl">Lacto-ovo vegetarian, with plenty of vegan options.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Western and Asian dishes, thin-crust pizza, and a cake counter. You don’t need to be vegetarian to enjoy it, you just need to be hungry.
            </p>
          </div>
          <dl className="self-start border-t border-line">
            {[
              [`${dishCount}`, "dishes and cakes on the menu"],
              ["0", "onion or garlic, in any dish"],
              ["In-house", "cakes, baked at the café"],
            ].map(([a, b]) => (
              <div key={b} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                <dt className="display text-4xl">{a}</dt>
                <dd className="text-right text-sm text-muted">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line bg-panel py-16 md:py-24" aria-labelledby="picks">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label text-accent">Chef’s picks</p>
              <h2 id="picks" className="display mt-3 text-5xl sm:text-6xl">Start here</h2>
            </div>
            <Link href="/menu" className="text-sm font-semibold underline underline-offset-4">Full menu</Link>
          </div>
          <ul className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
            <PickCard item={get("Z3")} cat="pizza" big className="lg:col-span-7 lg:row-span-2" />
            <PickCard item={get("E3")} cat="burgers" className="lg:col-span-5" />
            <PickCard item={get("P3")} cat="pasta" className="lg:col-span-5" />
            <PickCard item={get("R8")} cat="rice" className="lg:col-span-6" />
            <PickCard item={get("M1")} cat="steak" className="lg:col-span-6" />
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="cakes">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="label text-accent">Cake counter</p>
              <h2 id="cakes" className="display mt-3 text-5xl sm:text-6xl">Cakes, baked here.</h2>
            </div>
            <p className="max-w-md text-lg text-muted md:justify-self-end">
              Cheesecakes, carrot, red velvet and dark chocolate by the slice. Eggless and vegan cakes too. Whole cakes and party packs on pre-order.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cakes.map((c) => (
              <li key={c.code} className="flex flex-col overflow-hidden rounded-[3px] border border-line bg-white">
                <div className="relative aspect-square bg-panel">
                  <Image src={c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-contain p-8" />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-lg font-semibold leading-snug">{c.name}</h3>
                  {c.badge && <p className="mt-1 text-sm text-accent">{c.badge}</p>}
                  <p className="price mt-auto pt-3 text-muted">RM {money(c.price)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/cakes">See all cakes</Button>
            <Button href={cakeEnquiryLink(site)} variant="outline">Enquire about whole cakes</Button>
          </div>
        </div>
      </section>

      <section className="wrap pb-16 md:pb-24" aria-labelledby="gallery">
        <div className="mb-10">
          <p className="label text-accent">From our kitchen</p>
          <h2 id="gallery" className="display mt-3 text-5xl sm:text-6xl">What’s on the table</h2>
        </div>
        <Gallery photos={GALLERY} />
      </section>

      <section className="border-y border-line py-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="display text-5xl">{site.rating.value}<span className="text-2xl text-muted"> / 5</span></p>
          <p className="max-w-md text-muted">Rated {site.rating.value} on {site.rating.source} by {site.rating.count.toLocaleString("en-MY")} reviewers. Read what they said on Google Maps.</p>
          <Button href={site.links.googleMaps} variant="outline">Read reviews on Google</Button>
        </div>
      </section>

      <section className="on-dark bg-char text-paper">
        <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="label text-paper/50">Visit</p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">Come hungry.</h2>
            <address className="mt-6 not-italic text-lg leading-relaxed text-paper/80">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-4 text-paper/80"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.links.directions} variant="light">Get directions</Button>
              <Button href={site.whatsapp} variant="outline-light">WhatsApp us</Button>
            </div>
          </div>
          <table className="w-full self-start text-sm">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {site.hours.map((h) => (
                <tr key={h.day} className="border-b border-paper/15">
                  <th scope="row" className="py-3 text-left font-medium">{h.day}</th>
                  <td className="price py-3 text-right text-paper/80">{h.closed ? "Closed" : `${h.open} – ${h.close}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
