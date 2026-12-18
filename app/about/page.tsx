import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { getSite } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "About",
  description: "Vegelab is a vegetarian café in Cheras, Kuala Lumpur, open since 2019. No onion, no garlic, cakes baked in-house.",
  alternates: { canonical: "/about" },
};

export default async function About() {
  const site = await getSite();
  return (
    <>
      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <h1 className="display text-[3.6rem] text-leaf sm:text-[5rem]">A café for people who like to eat</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            We’ve been cooking vegetarian food in Cheras since {site.opened}, for everyone, whether or not they eat meat. Every dish is made without onion or garlic.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-panel">
          <Image src="/images/photos/table-spread-1600.webp" alt="Two people sharing a table full of Vegelab dishes, seen from above" fill priority sizes="(min-width:768px) 38rem, 92vw" className="object-cover object-[45%_50%]" />
        </div>
      </section>

      <section className="border-y border-line py-20 text-center md:py-28" aria-labelledby="mission">
        <div className="wrap">
          <h2 id="mission" className="label text-leaf-dark">Our mission</h2>
          <p className="display mx-auto mt-5 max-w-3xl text-5xl text-leaf sm:text-6xl">Advocates of delicious, responsible eating</p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">We want to help more people think about the food they eat. We believe eating vegetarian is good for our wellbeing and for the planet.</p>
        </div>
      </section>

      <section className="wrap py-20 text-center md:py-28" aria-label="How we cook">
        <ul className="grid gap-10 md:grid-cols-3">
          {[
            ["Western and local", "From pizza and pasta to nasi padang."],
            ["Fresh ingredients", "Every dish is freshly prepared."],
            ["Sauces from scratch", "Homemade, without additives."],
          ].map(([t, d]) => (
            <li key={t}><h3 className="display text-3xl text-forest">{t}</h3><p className="mt-2 text-muted">{d}</p></li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="stay">
        <div className="wrap flex flex-col items-center justify-center gap-10 text-center md:flex-row md:gap-20 md:text-left">
          <div className="relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-[22px] bg-panel">
            <Image src="/images/photos/cafe-shelf.webp" alt="White shelves inside Vegelab with plants, framed pictures and red paper lanterns" fill sizes="20rem" className="object-cover" />
          </div>
          <div>
          <h2 id="stay" className="display text-5xl text-leaf sm:text-6xl">Stay a while</h2>
          <p className="mt-4 max-w-sm text-lg text-muted">A cosy café with free Wi-Fi and soft acoustic music.</p>
          <Button href={site.links.reserve} size="lg" className="mt-8">Reserve a table</Button>
          </div>
        </div>
      </section>
    </>
  );
}
