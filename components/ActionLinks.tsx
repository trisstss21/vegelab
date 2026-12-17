import { Button } from "./Button";
import type { Site } from "@/lib/types";

export const cakeEnquiryLink = (site: Site) =>
  `${site.whatsapp}?text=${encodeURIComponent("Hi Vegelab, I'd like to enquire about a whole cake / party pack. ")}`;

/** The five core actions as a quiet row of links. */
export function ActionTiles({ site }: { site: Site }) {
  const tiles = [
    { h: site.links.reserve, t: "Reserve a table", d: "Pick a date and time" },
    { h: site.links.order, t: "Order online", d: "Delivery or pickup" },
    { h: "/menu", t: "Explore our menu", d: "Every dish and price" },
    { h: cakeEnquiryLink(site), t: "Whole cakes", d: "Enquire on WhatsApp" },
    { h: site.whatsapp, t: "WhatsApp us", d: site.phone.mobileDisplay },
  ];
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-5">
      {tiles.map((x, i) => {
        const ext = x.h.startsWith("http");
        const cls = `group flex h-full min-h-28 flex-col justify-between border-b border-r border-line p-5 transition-colors hover:bg-white ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`;
        const inner = (
          <>
            <span className="display text-[1.7rem]">{x.t}</span>
            <span className="mt-4 flex items-center justify-between text-sm text-muted">{x.d}<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
          </>
        );
        return (
          <li key={x.t} className={i === 4 ? "col-span-2 lg:col-span-1" : ""}>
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
