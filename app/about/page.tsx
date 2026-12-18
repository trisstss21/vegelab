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
          <h1 className="display text-[4rem] text-leaf sm:text-[6rem]">A café for people who like to eat</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>Vegelab has been open in Cheras since {site.opened}. We cook vegetarian food that we think anyone would enjoy, whether or not they eat meat.</p>
            <p>The menu runs from pizza, pasta and burgers to rice plates, plant-based steak and breakfast. Many dishes have a vegan option, and the cakes are baked in-house.</p>
            <p>Every dish is made without onion or garlic. We are vegetarian, but not halal certified.</p>
            <p className="display text-4xl text-forest">{site.tagline}</p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-char md:aspect-auto">
          <Image src={PHOTOS.burger.src} alt={PHOTOS.burger.alt} fill sizes="(min-width:768px) 45vw, 95vw" className="object-cover" style={{ objectPosition: "35% 50%" }} />
        </div>
      </section>
      <section className="on-dark bg-forest py-16 text-paper md:py-24" aria-labelledby="mission">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-center md:gap-14">
          <h2 id="mission" className="display text-[3.2rem] text-bright sm:text-7xl">Our mission and philosophy</h2>
          <div className="space-y-5 text-lg leading-relaxed text-paper/85">
            <p>We want to help more people think about the food they eat. We’re part of a community that promotes healthy eating, and we believe eating vegetarian is good for our wellbeing and for the planet.</p>
            <p className="display text-4xl text-gold">Advocates of delicious, responsible eating.</p>
          </div>
        </div>
      </section>
      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:gap-14 md:py-24" aria-labelledby="cosy">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-panel">
          <Image src="/images/photos/table-spread-1600.webp" alt="Two people sharing a table full of Vegelab dishes, seen from above" fill sizes="(min-width:768px) 38rem, 92vw" className="object-cover object-[45%_50%]" />
        </div>
        <div>
          <h2 id="cosy" className="display text-[3.2rem] text-leaf sm:text-7xl">Sit back and stay a while</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">Our café is a cosy place to slow down, with free Wi-Fi and soft acoustic music.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Button href={site.links.reserve}>Reserve a table</Button><Button href="/contact" variant="outline">Find us</Button></div>
        </div>
      </section>
      <section className="bg-panel py-16 md:py-20" aria-labelledby="food">
        <div className="wrap">
          <h2 id="food" className="display text-center text-[3.2rem] text-leaf sm:text-6xl">How we cook</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              ["Western and local", "Vegetarian dishes inspired by Western cooking and Malaysian favourites."],
              ["Fresh ingredients", "Every dish is freshly prepared, full of flavour and made to keep you going."],
              ["No additives in our sauces", "We make our sauces from scratch, for great taste and great value."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-2 border-leaf pt-4"><h3 className="display text-3xl text-forest">{t}</h3><p className="mt-2 text-muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap flex flex-wrap items-center justify-between gap-6 py-16">
        <p className="display text-5xl text-leaf">Come and eat.</p>
        <div className="flex flex-wrap gap-3"><Button href="/menu">See the menu</Button><Button href={site.links.reserve} variant="outline">Reserve a table</Button></div>
      </section>
    </>
  );
}
