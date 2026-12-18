import Image from "next/image";
import { Button } from "./Button";
import type { Site } from "@/lib/types";
import { PHOTOS } from "@/lib/photos";

export const cakeEnquiryLink = (site: Site) =>
  `${site.whatsapp}?text=${encodeURIComponent("Hi Vegelab, I'd like to enquire about a whole cake / party pack. ")}`;

/** The five core actions as photo tiles. */
export function ActionTiles({ site }: { site: Site }) {
  const tiles = [
    { h: site.links.reserve, t: "Reserve a table", img: PHOTOS.breakfast.src, pos: "50% 50%" },
    { h: site.links.order, t: "Order online", img: PHOTOS.chezzy.src, pos: "55% 50%" },
    { h: "/menu", t: "Explore our menu", img: PHOTOS.thai.src, pos: "50% 50%" },
    { h: cakeEnquiryLink(site), t: "Whole cakes", img: "/images/cakes/wheel-v2.webp", pos: "50% 50%", contain: true },
    { h: site.whatsapp, t: "WhatsApp us", img: PHOTOS.burger.src, pos: "35% 50%" },
  ];
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {tiles.map((x, i) => {
        const ext = x.h.startsWith("http");
        const cls = "group block";
        const inner = (
          <>
            <span className={`relative block aspect-[4/5] overflow-hidden rounded-[22px] ${x.contain ? "bg-panel" : "bg-char"}`}>
              <Image src={x.img} alt="" fill sizes="(min-width:1024px) 18vw, 45vw" quality={90} className={`transition-transform duration-500 group-hover:scale-[1.04] ${x.contain ? "object-contain p-5" : "object-cover"}`} style={{ objectPosition: x.pos }} />
            </span>
            <span className="display mt-3 block rounded-full bg-leaf px-4 py-2.5 text-center text-[1.35rem] text-white transition-colors group-hover:bg-leaf-dark">{x.t}</span>
          </>
        );
        return (
          <li key={x.t} className={i === 4 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto" : ""}>
            {ext ? <a className={cls} href={x.h} target="_blank" rel="noopener noreferrer">{inner}<span className="sr-only"> (opens in a new tab)</span></a>
              : <a className={cls} href={x.h}>{inner}</a>}
          </li>
        );
      })}
    </ul>
  );
}

export function PrimaryActions({ site }: { site: Site }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href={site.links.reserve}>Reserve a Table</Button>
      <Button href={site.links.order} variant="outline">Order Online</Button>
      <Button href="/menu" variant="outline">Explore Our Menu</Button>
    </div>
  );
}
