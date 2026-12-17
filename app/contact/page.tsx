import type { Metadata } from "next";
import { ActionTiles, cakeEnquiryLink } from "@/components/ActionLinks";
import { Button } from "@/components/Button";
import { OpenStatus } from "@/components/OpenStatus";
import { getSite } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Visit and contact",
  description: "Find Vegelab at G-03, Maxim Alam Damai, Taman Len Sen, Cheras, Kuala Lumpur. Opening hours, directions, reservations, phone and WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const site = await getSite();
  const { lat, lng } = site.address;
  const link = "font-bold underline decoration-2 underline-offset-4 hover:text-leaf-dark";
  const eventLink = `${site.whatsapp}?text=${encodeURIComponent("Hi Vegelab, I'd like to enquire about a special event / catering. ")}`;
  return (
    <>
      <section className="border-b-[3px] border-ink bg-sun">
        <div className="wrap py-14 md:py-20">
          <p className="label">Visit</p>
          <h1 className="display mt-3 text-6xl sm:text-8xl">Find us in Cheras</h1>
          {site.facts.wifi && <p className="mt-5 text-lg font-semibold">{site.facts.wifi}. Tables are limited, so reserving is a good idea.</p>}
        </div>
      </section>
      <div className="wrap py-14 md:py-20">
        <ActionTiles site={site} />
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-12">
            <div>
              <h2 className="label text-leaf-dark">Address</h2>
              <address className="mt-3 text-xl not-italic leading-relaxed">{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={site.links.directions} variant="sun">Get directions</Button>
                <Button href={site.links.googleMaps} variant="paper">Open in Google Maps</Button>
              </div>
            </div>
            <div>
              <h2 className="label text-leaf-dark">Hours</h2>
              <p className="mt-2 font-bold"><OpenStatus hours={site.hours} tz={site.timezone} /></p>
              <table className="mt-3 w-full max-w-sm">
                <caption className="sr-only">Opening hours</caption>
                <tbody>
                  {site.hours.map((h) => (
                    <tr key={h.day} className="border-b-2 border-dashed border-ink/25">
                      <th scope="row" className="py-2.5 text-left font-bold">{h.day}</th>
                      <td className="price py-2.5 text-right">{h.closed ? "Closed" : `${h.open} – ${h.close}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-sm text-muted">{site.hoursNote}</p>
            </div>
            <div>
              <h2 className="label text-leaf-dark">Contact</h2>
              <ul className="mt-3 space-y-2 text-lg">
                <li>WhatsApp and mobile: <a className={link} href={site.whatsapp} target="_blank" rel="noopener noreferrer">{site.phone.mobileDisplay}<span className="sr-only"> (opens WhatsApp)</span></a></li>
                <li>Call to book a table: <a className={link} href={`tel:${site.phone.landline}`}>{site.phone.landlineDisplay}</a></li>
                <li>Email: <a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><a className={link} href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> · <a className={link} href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              </ul>
              <p className="mt-3 text-sm text-muted">Reserved tables are held for 15 minutes. Call us if you’ll be late.</p>
            </div>
          </div>
          <div>
            <iframe
              title="Map showing Vegelab in Cheras, Kuala Lumpur"
              src={`https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`}
              loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="pop h-[26rem] w-full lg:sticky lg:top-28 lg:h-[34rem]"
            />
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="pop bg-butter p-7">
            <h2 className="display text-4xl">Whole cakes and party packs</h2>
            <p className="mt-3 font-medium">{site.cakePreorder}</p>
            <div className="mt-5 flex flex-wrap gap-3"><Button href={cakeEnquiryLink(site)} variant="leaf">WhatsApp</Button><Button href={`tel:${site.phone.mobile}`} variant="paper">Call</Button></div>
          </div>
          <div className="pop bg-white p-7">
            <h2 className="display text-4xl">Special events and catering</h2>
            <p className="mt-3 font-medium">Planning a gathering? Message us the date, headcount and what you have in mind.</p>
            <div className="mt-5"><Button href={eventLink} variant="leaf">WhatsApp</Button></div>
          </div>
        </div>
      </div>
    </>
  );
}
