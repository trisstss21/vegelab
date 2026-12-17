import type { Metadata } from "next";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PrimaryActions } from "@/components/ActionLinks";
import { getMenu, getSite } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Menu",
  description: "The full Vegelab menu with prices: pizza, pasta, burgers, rice, plant-based steak, cakes, coffee and juices. Vegetarian, no onion, no garlic.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage() {
  const [menu, site] = await Promise.all([getMenu(), getSite()]);
  return (
    <>
      <section className="border-b-[3px] border-ink bg-sun">
        <div className="wrap py-14 md:py-20">
          <p className="label">Menu</p>
          <h1 className="display mt-3 text-6xl sm:text-8xl">Everything we cook</h1>
          <div className="mt-6 grid max-w-3xl gap-2 text-lg font-medium">
            <p>All dishes are vegetarian and made without onion or garlic. Vegan dishes use no dairy, eggs or honey. Dairy and egg are marked on each dish. We are not halal certified.</p>
            <p className="text-base">{site.facts.serviceCharge} Ask the team about allergens.</p>
          </div>
        </div>
      </section>
      <div className="wrap pb-24">
        <MenuBrowser categories={menu.categories} currency={menu.currency} />
        <div className="mt-16 border-t-[3px] border-ink pt-10">
          <p className="display mb-5 text-4xl">Ready when you are.</p>
          <PrimaryActions site={site} />
        </div>
      </div>
    </>
  );
}
