import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getSite, SITE_URL } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Vegelab | Vegetarian café and cakes in Cheras, Kuala Lumpur", template: "%s | Vegelab" },
  description: "Vegetarian café in Cheras, Kuala Lumpur. Pizza, pasta, burgers, rice plates and cakes baked in-house. No onion, no garlic in any dish.",
  openGraph: {
    type: "website", siteName: "Vegelab", locale: "en_MY",
    images: [{ url: "/images/photos/star-pizza-2000.webp", width: 2000, height: 1325, alt: "Vegelab Star Pizza" }],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f7f3ea" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <html lang="en-MY">
      <body className="flex min-h-screen flex-col">
        <Header orderUrl={site.links.order} reserveUrl={site.links.reserve} />
        <main id="main" className="flex-1">{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
