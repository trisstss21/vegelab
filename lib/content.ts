import siteLocal from "@/content/site.json";
import menuLocal from "@/content/menu.json";
import type { Menu, Site } from "./types";

// Content lives in /content. If CONTENT_BASE_URL is set, the same two files are
// fetched from there (refreshed about every 5 minutes) and the bundled copy is
// the fallback if that request fails.
async function load<T>(file: string, fallback: unknown): Promise<T> {
  const base = process.env.CONTENT_BASE_URL;
  if (!base) return fallback as T;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/${file}`, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()) as T;
  } catch {
    return fallback as T;
  }
}

export const getSite = () => load<Site>("site.json", siteLocal);
export const getMenu = () => load<Menu>("menu.json", menuLocal);

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  // Set by Vercel: the site's main public address. It follows the custom domain once one is connected.
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://vegelabv9kk.vercel.app")
).replace(/\/$/, "");

// "21:30" -> "9:30 PM"
export const clock = (t: string) => {
  const [h, m] = t.split(":");
  return `${+h % 12 || 12}:${m} ${+h < 12 ? "AM" : "PM"}`;
};

export const money = (n: number) => n.toFixed(2);

export function findItem(menu: Menu, code: string) {
  for (const c of menu.categories) {
    const i = c.items.find((x) => x.code === code);
    if (i) return i;
  }
  return undefined;
}
