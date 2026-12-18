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
  description: "Cheesecakes, carrot cake and dark chocolate, baked in-house at Vegelab in Cheras. Eggless and vegan cakes available. Whole cakes on pre-order.",
  alternates: { canonical: "/cakes" },
};

function Feature({ c }: { c: MenuItem }) {
  return (
    <li className="grid overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_var(--color-line)] sm:grid-cols-[1fr_1.1fr]">
      <div className="relative aspect-square bg-panel sm:aspect-auto sm:min-h-[18rem]">
        <Image src={c.card ?? c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22rem, (min-width:640px) 30vw, 90vw" className={c.card ? "object-cover sm:object-[28%_50%]" : "object-contain p-8"} />
      </div>
      <div className="flex flex-col p-6">
        <p className="label text-muted">{c.note}</p>
        <h3 className="display mt-2 text-4xl text-forest sm:text-5xl">{c.name}</h3>
        {c.badge && <p className="mt-2 font-semibold text-leaf-dark">{c.badge}</p>}
        <p className="mt-3 flex flex-wrap gap-1.5">{c.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
        <p className="display mt-auto pt-6 text-3xl text-leaf">RM {money(c.price)}</p>
      </div>
    </li>
  );
}

function Tile({ c }: { c: MenuItem }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_var(--color-line)]">
      <div className="relative aspect-square bg-panel">
        <Image src={c.card ?? c.photo!} alt={c.name} fill sizes="(min-width:1024px) 22rem, (min-width:640px) 45vw, 90vw" className={c.card ? "object-cover" : "object-contain p-6"} />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-[1.7rem] leading-none text-forest">{c.name}</h3>
          <span className="display shrink-0 text-[1.7rem] leading-none text-leaf">RM {money(c.price)}</span>
        </div>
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
  const tiles = items.filter((i) => (i.card || i.photo) && !i.badge);
  const plain = items.filter((i) => !i.card && !i.photo && !i.badge);
  const enquiry = cakeEnquiryLink(site);
  return (
    <>
      <section className="bg-panel">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div>
            <h1 className="display text-[4.5rem] text-leaf sm:text-[7rem]">Baked <span className="whitespace-nowrap">in-house</span></h1>
            <p className="mt-6 max-w-md text-lg text-muted">Slices to have with coffee, and whole cakes for the table at home. There are eggless and vegan cakes on the counter too.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={enquiry}>Enquire About Whole Cakes</Button>
              <Button href={`tel:${site.phone.mobile}`} variant="outline">Call {site.phone.mobileDisplay}</Button>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <Image src="/images/cakes/wheel-v2.webp" alt="A whole cake sliced into portions, with the Vegelab logo" fill priority sizes="24rem" className="object-contain" />
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="fav">
        <h2 id="fav" className="display text-center text-[3.2rem] text-leaf sm:text-7xl">The two to try</h2>
        <ul className="mt-8 grid gap-6 lg:grid-cols-2">{featured.map((c) => <Feature key={c.code} c={c} />)}</ul>
      </section>

      <section className="pb-16 pt-4 md:pb-24 md:pt-24" aria-labelledby="slices">
        <div className="wrap">
          <h2 id="slices" className="display text-center text-[3.2rem] text-leaf sm:text-7xl">By the slice</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{tiles.map((c) => <Tile key={c.code} c={c} />)}</ul>
          {plain.length > 0 && (
            <>
              <p className="label mt-12 text-muted">Also at the counter</p>
              <ul className="mt-1 grid md:grid-cols-2 md:gap-x-12">
                {plain.map((c) => (
                  <li key={c.code} className="flex items-start justify-between gap-4 border-b border-line py-4">
                    <div>
                      <h3 className="font-bold text-forest">{c.name}</h3>
                      {c.note && <p className="text-sm text-muted">{c.note}</p>}
                      <p className="mt-1.5 flex flex-wrap gap-1.5">{c.tags.map((t) => <DietTag key={t} tag={t} />)}</p>
                    </div>
                    <p className="price font-bold text-leaf-dark">RM {money(c.price)}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-6 text-sm text-muted">Prices in {menu.currency}. The selection can vary day to day, so ask in store.</p>
        </div>
      </section>

      <section className="on-dark bg-forest text-paper">
        <div className="wrap grid gap-8 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <h2 className="display text-5xl text-bright sm:text-6xl">Whole cakes and party packs</h2>
            <p className="mt-4 max-w-md text-paper/75">{site.cakePreorder} Message us what you have in mind and we’ll reply with what’s possible.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button href={enquiry}>WhatsApp</Button>
            <Button href={`tel:${site.phone.mobile}`} variant="outline-light">Call</Button>
            <Button href={site.links.cakes ?? site.links.order} variant="outline-light">Pre-order on Oddle</Button>
          </div>
        </div>
      </section>
    </>
  );
}
