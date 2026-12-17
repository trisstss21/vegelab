import { Button } from "./Button";
import type { Site } from "@/lib/types";

export const cakeEnquiryLink = (site: Site) =>
  `${site.whatsapp}?text=${encodeURIComponent("Hi Vegelab, I'd like to enquire about a whole cake / party pack. ")}`;

/** The five core actions, used on the home page and the contact page. */
export function ActionTiles({ site }: { site: Site }) {
  const tiles = [
    { h: site.links.reserve, t: "Reserve a Table", d: "Pick a date and time", tone: "bg-sun" },
    { h: site.links.order, t: "Order Online", d: "Delivery or pickup", tone: "bg-leaf text-white" },
    { h: "/menu", t: "Explore Our Menu", d: "Every dish and price", tone: "bg-white" },
    { h: cakeEnquiryLink(site), t: "Whole Cakes", d: "Enquire on WhatsApp", tone: "bg-butter" },
    { h: site.whatsapp, t: "WhatsApp Us", d: site.phone.mobileDisplay, tone: "bg-white" },
  ];
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      {tiles.map((x, i) => {
        const ext = x.h.startsWith("http");
        const cls = `pop-sm flex h-full min-h-28 flex-col justify-between p-4 transition-transform hover:-translate-y-1 ${x.tone} ${i === 0 || i === 4 ? "col-span-2 lg:col-span-1" : ""}`;
        const inner = (
          <>
            <span className="display text-2xl leading-none sm:text-[1.7rem]">{x.t}</span>
            <span className="mt-3 flex items-center justify-between text-sm font-semibold opacity-80">{x.d}<span aria-hidden="true">→</span></span>
          </>
        );
        return (
          <li key={x.t}>
            {ext ? <a className={cls} href={x.h} target="_blank" rel="noopener noreferrer">{inner}<span className="sr-only"> (opens in a new tab)</span></a>
              : <a className={cls} href={x.h}>{inner}</a>}
          </li>
        );
      })}
    </ul>
  );
}

export function PrimaryActions({ site, size = "lg" }: { site: Site; size?: "md" | "lg" }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href={site.links.reserve} variant="ink" size={size}>Reserve a Table</Button>
      <Button href={site.links.order} variant="leaf" size={size}>Order Online</Button>
      <Button href="/menu" variant="paper" size={size}>Explore Our Menu</Button>
    </div>
  );
}
