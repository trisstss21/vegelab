import type { Site } from "@/lib/types";
import { SITE_URL } from "@/lib/content";


export function JsonLd({ site }: { site: Site }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/vegelab-logo.png`,
    image: `${SITE_URL}/images/photos/star-pizza-2000.webp`,
    description: site.description,
    servesCuisine: ["Vegetarian", "Western", "Asian"],
    telephone: site.phone.mobile,
    email: site.email,
    hasMenu: `${SITE_URL}/menu`,
    address: { "@type": "PostalAddress", streetAddress: "G-03, Maxim Alam Damai, Tmn Len Sen, 43 Jalan 9, Cheras", addressLocality: "Kuala Lumpur", postalCode: "56000", addressCountry: "MY" },
    geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
    openingHoursSpecification: site.hours.filter((h) => !h.closed).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.open, closes: h.close })),
    sameAs: [site.social.facebook, site.social.instagram],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
