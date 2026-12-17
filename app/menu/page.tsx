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
    <div className="wrap pb-24 pt-14 md:pt-20">
      <h1 className="display text-center text-[4.5rem] text-leaf sm:text-[7rem]">Our menu</h1>
      <div className="mx-auto mt-4 grid max-w-3xl gap-2 text-center text-muted">
        <p>All dishes are vegetarian and made without onion or garlic. Vegan dishes use no dairy, eggs or honey. Dairy and egg are marked on each dish. We are not halal certified.</p>
        <p>{site.facts.serviceCharge} Ask the team about allergens.</p>
      </div>
      <MenuBrowser categories={menu.categories} currency={menu.currency} />
      <div className="mt-16 border-t-2 border-leaf pt-10">
        <p className="display mb-5 text-5xl text-forest">Ready when you are.</p>
        <PrimaryActions site={site} />
      </div>
    </div>
  );
}
