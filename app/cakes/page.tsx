import type { Metadata } from "next";
import Image from "next/image";
import { cakeEnquiryLink } from "@/components/ActionLinks";
import { Button } from "@/components/Button";
import { DietTag } from "@/components/DietTag";
import { getMenu, getSite, money } from "@/lib/content";
import type { MenuItem } from "@/lib/types";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Cakes and desserts",
  description: "Cheesecakes, carrot cake, red velvet and dark chocolate, baked in-house at Vegelab in Cheras. Eggless and vegan cakes available. Whole cakes on pre-order.",
  alternates: { canonical: "/cakes" },
};

function Feature({ c }: { c: MenuItem }) {
  return (
    <li className="pop grid sm:grid-cols-[1fr_1.1fr]">
      <div className="relative aspect-square border-b-[2.5px] border-ink bg-butter sm:aspect-auto sm:min-h-[18rem] sm:border-b-0 sm:border-r-[2.5px]">
        <Image src={c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22rem, (min-width:640px) 30vw, 90vw" className="object-contain p-8" />
      </div>
      <div className="flex flex-col p-6">
        <p className="label text-leaf-dark">{c.note}</p>
        <h3 className="display mt-2 text-3xl leading-[1] sm:text-4xl">{c.name}</h3>
        {c.badge && <p className="mt-2 text-base font-bold text-leaf-dark">{c.badge}</p>}
        <p className="mt-3 flex flex-wrap gap-1.5">{c.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
        <p className="display price mt-auto pt-6 text-3xl">RM {money(c.price)}</p>
      </div>
    </li>
  );
}

function Tile({ c }: { c: MenuItem }) {
  return (
    <li className="pop flex flex-col">
      <div className="relative aspect-[5/4] border-b-[2.5px] border-ink bg-butter">
        <Image src={c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22rem, (min-width:640px) 45vw, 90vw" className="object-contain p-6" />
        <span className="display price absolute right-3 top-3 rotate-3 rounded-full border-2 border-ink bg-sun px-3 py-1 text-lg">{money(c.price)}</span>
      </div>
      <div className="p-4">
        <h3 className="display text-2xl leading-[1.02]">{c.name}</h3>
        {c.note && <p className="mt-1 text-sm text-muted">{c.note}</p>}
        <p className="mt-3 flex flex-wrap gap-1.5">{c.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
      </div>
    </li>
  );
}

export default async function Cakes() {
  const [menu, site] = await Promise.all([getMenu(), getSite()]);
  const items = menu.categories.find((c) => c.id === "desserts")?.items ?? [];
  const featured = items.filter((i) => i.badge);
  const tiles = items.filter((i) => i.photo && !i.badge);
  const plain = items.filter((i) => !i.photo && !i.badge);
  const enquiry = cakeEnquiryLink(site);
  return (
    <>
      <section className="on-leaf border-b-[3px] border-ink bg-leaf text-white">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div>
            <p className="label text-sun">Cakes and desserts</p>
            <h1 className="display mt-3 text-6xl sm:text-8xl">Baked <span className="whitespace-nowrap">in-house</span></h1>
            <p className="mt-6 max-w-md text-lg">Slices to have with coffee, and whole cakes for the table at home. There are eggless and vegan cakes on the counter too.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={enquiry} variant="sun" size="lg">Enquire on WhatsApp</Button>
              <Button href={`tel:${site.phone.mobile}`} variant="paper" size="lg">Call {site.phone.mobileDisplay}</Button>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <Image src="/images/cakes/wheel.webp" alt="A whole cake sliced into portions, with the Vegelab logo" fill priority sizes="24rem" className="object-contain" />
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="fav">
        <p className="label text-leaf-dark">Customer favourites</p>
        <h2 id="fav" className="display mt-2 text-5xl sm:text-6xl">The two to try</h2>
        <ul className="mt-8 grid gap-6 lg:grid-cols-2">{featured.map((c) => <Feature key={c.code} c={c} />)}</ul>
      </section>

      <section className="border-y-[3px] border-ink bg-butter py-16 md:py-24" aria-labelledby="slices">
        <div className="wrap">
          <h2 id="slices" className="display text-5xl sm:text-6xl">By the slice</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{tiles.map((c) => <Tile key={c.code} c={c} />)}</ul>
          {plain.length > 0 && (
            <>
              <p className="label mt-12 text-leaf-dark">Also at the counter</p>
              <ul className="mt-2 grid md:grid-cols-2 md:gap-x-12">
                {plain.map((c) => (
                  <li key={c.code} className="flex items-start justify-between gap-4 border-b-2 border-dashed border-ink/25 py-3.5">
                    <div>
                      <h3 className="font-bold">{c.name}</h3>
                      {c.note && <p className="text-sm text-muted">{c.note}</p>}
                      <p className="mt-1.5 flex flex-wrap gap-1.5">{c.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
                    </div>
                    <p className="price text-lg font-extrabold">RM {money(c.price)}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-6 text-sm font-semibold text-muted">Prices in {menu.currency}. The selection can vary day to day, so ask in store.</p>
        </div>
      </section>

      <section className="on-dark bg-ink text-cream">
        <div className="wrap grid gap-8 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <h2 className="display text-5xl text-sun sm:text-6xl">Whole cakes and party packs</h2>
            <p className="mt-4 max-w-md text-lg text-cream/80">{site.cakePreorder} Message us what you have in mind and we’ll reply with what’s possible.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button href={enquiry} variant="sun">WhatsApp</Button>
            <Button href={`tel:${site.phone.mobile}`} variant="paper">Call</Button>
            <Button href={site.links.order} variant="leaf">Pre-order on Oddle</Button>
          </div>
        </div>
      </section>
    </>
  );
}
