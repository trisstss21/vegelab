import type { Site } from "@/lib/types";
import { Button } from "./Button";

const STAR = "M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z";
const Row = ({ className }: { className: string }) => (
  <svg viewBox="0 0 128 24" width="128" height="24" fill="currentColor" className={className} aria-hidden="true">
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={STAR} transform={`translate(${k * 26} 0)`} />)}
  </svg>
);

/** The first three reviews in content/site.json, as short quotes. */
export function Reviews({ site }: { site: Site }) {
  const pct = (Number(site.rating.value) / 5) * 100;
  return (
    <section className="border-t border-line py-20 md:py-28" aria-labelledby="reviews">
      <div className="wrap text-center">
        <h2 id="reviews" className="display text-5xl text-leaf sm:text-6xl">What our customers say</h2>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <div className="relative w-[128px]" role="img" aria-label={`${site.rating.value} out of 5 stars`}>
            <Row className="text-ink/15" />
            <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}><Row className="max-w-none text-[#c9962f]" /></div>
          </div>
          <p className="text-muted"><strong className="text-ink">{site.rating.value}</strong> from {site.rating.count.toLocaleString("en-MY")} reviews on {site.rating.source}</p>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {(site.reviews ?? []).slice(0, 3).map((r) => (
            <li key={r.quote}>
              <figure>
                <blockquote className="mx-auto max-w-sm text-xl font-semibold leading-snug text-forest">“{r.quote}”</blockquote>
                <figcaption className="mt-3 text-sm text-muted">{r.source} review</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Button href={site.links.googleMaps} variant="outline" size="lg" className="mt-12">Read more on Google</Button>
      </div>
    </section>
  );
}
