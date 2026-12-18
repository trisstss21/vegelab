import type { Site } from "@/lib/types";
import { Button } from "./Button";

const STAR = "M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z";
const Row = ({ className }: { className: string }) => (
  <svg viewBox="0 0 128 24" width="160" height="30" fill="currentColor" className={className} aria-hidden="true">
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={STAR} transform={`translate(${k * 26} 0)`} />)}
  </svg>
);

/** Short quotes from real customer reviews. Edit them in content/site.json. */
export function Reviews({ site }: { site: Site }) {
  const pct = (Number(site.rating.value) / 5) * 100;
  return (
    <section className="on-dark bg-forest py-16 text-paper md:py-24" aria-labelledby="reviews">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="reviews" className="display max-w-[9em] text-[3.2rem] text-bright sm:text-7xl">What our customers say</h2>
          <div className="flex items-center gap-5">
            <p className="display text-[5.5rem] leading-none text-gold">{site.rating.value}</p>
            <div>
              <div className="relative w-[160px]" role="img" aria-label={`${site.rating.value} out of 5 stars`}>
                <Row className="text-paper/25" />
                <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}><Row className="max-w-none text-gold" /></div>
              </div>
              <p className="mt-2 text-sm text-paper/85">{site.rating.count.toLocaleString("en-MY")} reviews on {site.rating.source}</p>
            </div>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(site.reviews ?? []).map((r) => (
            <li key={r.quote} className="flex">
              <figure className="flex w-full flex-col rounded-[22px] bg-paper p-6 text-ink sm:p-7">
                <blockquote className="text-xl font-semibold leading-snug text-forest">“{r.quote}”</blockquote>
                <figcaption className="mt-auto pt-5 text-sm text-muted">{r.source} review</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center"><Button href={site.links.googleMaps} variant="outline-light" size="lg">Read all reviews on Google</Button></div>
      </div>
    </section>
  );
}
