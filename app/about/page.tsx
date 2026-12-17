import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { getSite } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "About",
  description: "Vegelab is a vegetarian café in Cheras, Kuala Lumpur, open since June 2019. No onion, no garlic, cakes baked in-house.",
  alternates: { canonical: "/about" },
};

export default async function About() {
  const site = await getSite();
  return (
    <>
      <section className="wrap grid gap-12 py-14 md:grid-cols-2 md:py-24">
        <div>
          <p className="label text-accent">About</p>
          <h1 className="display mt-3 text-6xl sm:text-7xl">A café for people who like to eat</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>Vegelab has been open in Cheras since {site.opened}. We cook vegetarian food that we think anyone would enjoy, whether or not they eat meat.</p>
            <p>The menu runs from pizza, pasta and burgers to rice plates, plant-based steak and breakfast. Many dishes have a vegan option, and the cakes are baked in-house.</p>
            <p>Every dish is made without onion or garlic. We are vegetarian, but not halal certified.</p>
            <p className="display text-3xl text-ink">{site.tagline}</p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-char md:aspect-auto">
          <Image src={PHOTOS.burger.src} alt={PHOTOS.burger.alt} fill sizes="(min-width:768px) 45vw, 95vw" className="object-cover" style={{ objectPosition: "35% 50%" }} />
        </div>
      </section>
      <section className="border-t border-line bg-panel py-16">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {[
            ["No onion, no garlic", "Every dish on the menu is made without them."],
            ["Vegan options", "Look for the vegan and vegan-option marks on the menu. Vegan dishes use no dairy, eggs or honey."],
            ["Cakes baked here", "Slices at the counter, whole cakes and party packs on pre-order."],
          ].map(([t, d]) => (
            <div key={t}><h2 className="display text-3xl">{t}</h2><p className="mt-2 text-muted">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="wrap flex flex-wrap items-center justify-between gap-6 py-16">
        <p className="display text-4xl">Come and eat.</p>
        <div className="flex flex-wrap gap-3"><Button href="/menu">See the menu</Button><Button href={site.links.reserve} variant="outline">Reserve a table</Button></div>
      </section>
    </>
  );
}
