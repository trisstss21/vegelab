import Image from "next/image";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/Reviews";
import { LazySusan, type SusanDish } from "@/components/LazySusan";
import { Spin } from "@/components/Spin";
import { OpenStatus } from "@/components/OpenStatus";
import { clock, findItem, getMenu, getSite, money } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";

export const revalidate = 300;

/** Menu codes on the turntable, in order. Names and prices come from the menu. */
const SUSAN = [["E2", "burger"], ["A2V", "A4"], ["R4", "R8"], ["M1", "M1"], ["A4V", "A6"], ["P2", "P3"]];
const SAY: Record<string, string> = { V: "Vegan", VO: "Vegan option", S: "Spicy" };

export default async function Home() {
  const [site, menu] = await Promise.all([getSite(), getMenu()]);
  const susan = SUSAN.flatMap(([code, img]): SusanDish[] => {
    const i = findItem(menu, code);
    return i ? [{ name: i.name.split(",")[0], price: `RM ${money(i.price)}`, note: i.tags.map((t) => SAY[t]).filter(Boolean).join(", "), img: `/images/plates/${img}.webp` }] : [];
  });

  return (
    <>
      <JsonLd site={site} />

      <section className="on-dark relative isolate overflow-hidden bg-char text-paper">
        <div className="absolute inset-x-0 top-0 -z-10 h-[44%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[62%]">
          <Image src="/images/photos/blt-burger-hero-v2.webp" alt={PHOTOS.burger.alt} fill priority quality={90} sizes="(min-width:1024px) 62vw, 100vw" className="object-cover object-[50%_60%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-char/40 via-transparent to-transparent lg:from-char lg:via-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-char via-char/10 to-transparent lg:hidden" />
        </div>
        <div className="wrap flex min-h-[55.5rem] flex-col justify-end py-14 lg:min-h-[40rem] lg:justify-center lg:py-20">
          <p className="label rise text-bright">Vegetarian café · Cheras, Kuala Lumpur</p>
          <h1 className="display rise rise-2 mt-4 max-w-[11ch] text-[4.6rem] text-paper sm:text-[6.5rem] lg:text-[8.5rem]">Vegetarian food you’d order anyway.</h1>
          <p className="rise rise-3 mt-6 max-w-md text-lg leading-relaxed text-paper/85">
            Pizza, pasta, burgers, rice plates and cakes baked in-house. No onion or garlic in any dish.
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
            <Button href={site.links.reserve} size="lg">Reserve a Table</Button>
            <Button href={site.links.order} variant="outline-light" size="lg">Order Online</Button>
          </div>
          <p className="rise rise-3 mt-6 text-sm text-paper/80"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
        </div>
      </section>

      <section className="border-b border-line" aria-label="About our food">
        <ul className="wrap flex flex-col items-center justify-center gap-x-16 gap-y-2 py-8 text-center font-bold text-leaf-dark sm:flex-row md:text-lg">
          <li>No onion, no garlic</li>
          <li>Vegan options</li>
          <li>Baked in-house</li>
        </ul>
      </section>

      <LazySusan title="Start with these" dishes={susan} />

      <section className="wrap grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28" aria-labelledby="cakes">
        <Spin className="mx-auto aspect-square w-full max-w-[21rem] md:order-2 md:max-w-[29rem]">
          <Image src="/images/cakes/wheel-v2.webp" alt="A whole cake made of different slices, with the Vegelab logo in the middle" fill sizes="29rem" className="object-contain" />
        </Spin>
        <div className="text-center md:text-left">
          <h2 id="cakes" className="display text-5xl text-leaf sm:text-6xl">Cakes, baked here</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted md:mx-0">By the slice, or whole on pre-order. Eggless and vegan cakes too.</p>
          <Button href="/cakes" variant="outline" size="lg" className="mt-8">See all cakes</Button>
        </div>
      </section>

      <section className="bg-panel" aria-labelledby="functions">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[22px]">
            <Image src="/images/functions/spread.webp" alt="Boxes of mini cakes, tarts, sandwiches, wraps and fruit laid out on a long table" fill sizes="22rem" className="object-cover object-bottom" />
          </div>
          <div className="text-center md:text-left">
            <h2 id="functions" className="display text-5xl text-leaf sm:text-6xl">Having a function?</h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted md:mx-0">We’ll do the food. Sharing menus with starters, mains, cakes and drinks, from RM 38 per person.</p>
            <Button href="/functions" size="lg" className="mt-8">See function menus</Button>
          </div>
        </div>
      </section>

      <Reviews site={site} />

      <section className="on-dark bg-forest text-paper">
        <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h2 className="display text-5xl text-bright sm:text-6xl">Come hungry.</h2>
            <address className="mt-6 not-italic text-lg leading-relaxed text-paper/85">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-4 text-paper/85"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.links.directions}>Get directions</Button>
              <Button href={site.whatsapp} variant="outline-light">WhatsApp us</Button>
            </div>
          </div>
          <table className="w-full self-start text-sm">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {site.hours.map((h) => (
                <tr key={h.day} className="border-b border-paper/15">
                  <th scope="row" className="py-3 text-left font-medium">{h.day}</th>
                  <td className="price py-3 text-right text-paper/85">{h.closed ? "Closed" : `${clock(h.open!)} – ${clock(h.close!)}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
