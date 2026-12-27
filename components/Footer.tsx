import Image from "next/image";
import Link from "next/link";
import type { Site } from "@/lib/types";

export function Footer({ site }: { site: Site }) {
  const link = "underline-offset-4 hover:text-gold hover:underline";
  return (
    <footer className="on-dark border-t border-paper/15 bg-forest text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/images/vegelab-logo.png" alt="Vegelab" width={128} height={128} className="h-32 w-32" />
          <p className="display mt-5 max-w-sm text-4xl text-gold">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm text-paper/65">Vegetarian café. No onion, no garlic in any dish.</p>
        </div>
        <div>
          <p className="label text-bright">Find us</p>
          <address className="mt-4 not-italic leading-relaxed text-paper/90">
            {site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <p className="mt-4 text-paper/90">
            <a className={`block ${link}`} href={`tel:${site.phone.mobile}`}>{site.phone.mobileDisplay}</a>
            <a className={`block ${link}`} href={`tel:${site.phone.landline}`}>{site.phone.landlineDisplay}</a>
            <a className={`block ${link}`} href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <p className="label text-bright">Explore</p>
          <ul className="mt-4 space-y-2 text-paper/90">
            <li><Link className={link} href="/">Home</Link></li>
            <li><Link className={link} href="/menu">Our menu</Link></li>
            <li><Link className={link} href="/cakes">Cakes</Link></li>
            <li><Link className={link} href="/functions">Functions and parties</Link></li>
            <li><Link className={link} href="/about">About</Link></li>
            <li><Link className={link} href="/contact">Hours and directions</Link></li>
            <li><a className={link} href={site.links.reserve} target="_blank" rel="noopener noreferrer">Reserve a table</a></li>
            <li><a className={link} href={site.links.order} target="_blank" rel="noopener noreferrer">Order online</a></li>
            <li><a className={link} href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className={link} href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <p className="wrap py-5 text-xs text-paper/50">© {new Date().getFullYear()} Vegelab, Cheras, Kuala Lumpur.</p>
      </div>
    </footer>
  );
}
