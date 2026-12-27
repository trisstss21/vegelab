import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { FunctionPlanner } from "@/components/FunctionPlanner";
import { PartyTable } from "@/components/PartyTable";
import data from "@/content/functions.json";
import { getSite } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Functions and parties",
  description: "Vegetarian sharing menus for birthdays, office lunches and family gatherings in Kuala Lumpur, from RM 38 per person.",
  alternates: { canonical: "/functions" },
};

export default async function Functions() {
  const site = await getSite();
  // Questions without an answer in content/functions.json stay hidden until one is added.
  const known = (data.goodToKnow as { q: string; a: string | null }[]).filter((g) => g.a);
  return (
    <>
      <section className="bg-panel">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.25fr_1fr] md:gap-16 md:py-20">
          <div>
            <h1 className="display text-[4.2rem] text-leaf sm:text-[6.5rem]">Having a function? We’ll do the food.</h1>
            <p className="mt-6 max-w-md text-lg text-muted">Sharing menus for birthdays, office lunches and family gatherings. Starters, mains, cakes and drinks, all vegetarian.</p>
            <p className="display mt-6 text-4xl text-forest">From RM {data.priceFrom} per person</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button href="#menus" size="lg">See the menus</Button><Button href="#plan" variant="outline" size="lg">Plan my function</Button></div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[24rem] overflow-hidden rounded-[22px] bg-char">
            <Image src="/images/functions/spread.webp" alt="Boxes of mini cheesecakes, fruit tarts, brownies, sandwiches, wraps and fruit laid out on a long table" fill priority sizes="24rem" className="object-cover" />
          </div>
        </div>
      </section>

      <PartyTable />
      <FunctionPlanner whatsapp={site.whatsapp} />

      <section className="wrap py-16 md:py-24" aria-labelledby="sweet">
        <h2 id="sweet" className="display text-center text-[3.2rem] text-leaf sm:text-7xl">Save room for cake</h2>
        <p className="mx-auto mt-4 max-w-md text-center text-lg text-muted">Our cakes are baked in-house. Ask us about mini cakes and slices for your table.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.33fr]">
          <div className="relative aspect-[7/6] overflow-hidden rounded-[22px] md:aspect-auto md:min-h-[24rem]"><Image src="/images/functions/mini-cakes.webp" alt="A three-tier glass stand filled with mini cheesecakes and fruit tarts" fill sizes="(min-width:768px) 32rem, 90vw" className="object-cover" /></div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[22px]"><Image src="/images/functions/chocolate-cake.webp" alt="A tray of glossy chocolate cake slices topped with chopped nuts" fill sizes="(min-width:768px) 42rem, 90vw" className="object-cover" /></div>
        </div>
      </section>

      {known.length > 0 && <section className="border-t border-line py-16 md:py-20" aria-labelledby="know">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_1.6fr]">
          <h2 id="know" className="display text-5xl text-leaf sm:text-6xl">Good to know</h2>
          <dl>
            {known.map((g) => (
              <div key={g.q} className="flex items-center justify-between gap-4 border-b border-line py-4">
                <dt className="font-bold text-forest">{g.q}</dt>
                <dd className="text-right text-muted">{g.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>}
    </>
  );
}
