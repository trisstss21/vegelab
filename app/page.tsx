import Image from "next/image";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/Reviews";
import { OpenStatus } from "@/components/OpenStatus";
import { clock, getSite } from "@/lib/content";
import { GALLERY, PHOTOS } from "@/lib/photos";

export const revalidate = 300;

export default async function Home() {
  const site = await getSite();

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

      <section className="overflow-hidden py-20 md:py-28" aria-labelledby="gallery">
        <Gallery photos={GALLERY} title="What’s on the table" />
        <div className="mt-8 text-center"><Button href="/menu" size="lg">See full menu</Button></div>
      </section>

      <section className="wrap grid items-center gap-10 pb-20 md:grid-cols-2 md:gap-16 md:pb-28" aria-labelledby="cakes">
        <div className="relative mx-auto aspect-square w-full max-w-[20rem] md:order-2 md:max-w-[24rem]">
          <Image src="/images/cakes/wheel-v2.webp" alt="A whole cake made of different slices, with the Vegelab logo in the middle" fill sizes="24rem" className="object-contain" />
        </div>
        <div className="text-center md:text-left">
          <h2 id="cakes" className="display text-5xl text-leaf sm:text-6xl">Cakes, baked here</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted md:mx-0">By the slice, or whole on pre-order. Eggless and vegan cakes too.</p>
          <Button href="/cakes" variant="outline" size="lg" className="mt-8">See all cakes</Button>
        </div>
      </section>

      <Reviews site={site} />

      <section className="on-dark bg-char text-paper">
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
