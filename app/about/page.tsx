import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Sticker } from "@/components/Sticker";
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
      <section className="border-b-[3px] border-ink bg-sun">
        <div className="wrap grid gap-12 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="label">About</p>
            <h1 className="display mt-3 text-6xl sm:text-8xl">A café for people who like to eat</h1>
            <div className="mt-8 space-y-5 text-lg font-medium leading-relaxed">
              <p>Vegelab has been open in Cheras since {site.opened}. We cook vegetarian food that we think anyone would enjoy, whether or not they eat meat.</p>
              <p>The menu runs from pizza, pasta and burgers to rice plates, plant-based steak and breakfast. Many dishes have a vegan option, and the cakes are baked in-house.</p>
              <p>Every dish is made without onion or garlic. We are vegetarian, but not halal certified.</p>
            </div>
          </div>
          <div className="relative">
            <div className="pop relative aspect-[4/3] -rotate-1 bg-ink md:aspect-[4/5]">
              <Image src={PHOTOS.burger.src} alt={PHOTOS.burger.alt} fill sizes="(min-width:768px) 45vw, 95vw" className="object-cover" style={{ objectPosition: "35% 50%" }} />
            </div>
            <Sticker className="absolute -bottom-6 -left-2 sm:-left-8" tone="leaf">Love food</Sticker>
          </div>
        </div>
      </section>
      <section className="wrap py-16 md:py-24">
        <p className="display text-5xl text-leaf-dark sm:text-7xl">{site.tagline}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ["No onion, no garlic", "Every dish on the menu is made without them.", "bg-butter"],
            ["Vegan options", "Look for the vegan and vegan-option marks on the menu. Vegan dishes use no dairy, eggs or honey.", "bg-white"],
            ["Cakes baked here", "Slices at the counter, whole cakes and party packs on pre-order.", "bg-butter"],
          ].map(([t, d, tone]) => (
            <div key={t} className={`pop p-6 ${tone}`}><h2 className="display text-3xl">{t}</h2><p className="mt-3 font-medium">{d}</p></div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t-[3px] border-ink pt-10">
          <p className="display text-4xl sm:text-5xl">Come and eat.</p>
          <div className="flex flex-wrap gap-3"><Button href="/menu">See the menu</Button><Button href={site.links.reserve} variant="leaf">Reserve a table</Button></div>
        </div>
      </section>
    </>
  );
}
