"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/menu", label: "Menu" },
  { href: "/cakes", label: "Cakes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit" },
];
const pill = "rounded-full border-[2.5px] border-ink px-5 py-2 text-[0.9rem] font-extrabold shadow-[3px_3px_0_#17150f] transition-transform hover:-translate-y-px";

export function Header({ orderUrl, reserveUrl }: { orderUrl: string; reserveUrl: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-cream">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-4">
        <Link href="/" aria-label="Vegelab home" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="" width={52} height={52} priority className="h-[3.25rem] w-[3.25rem]" />
          <span className="display hidden text-3xl sm:block">Vegelab</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
              className={`text-[0.95rem] font-extrabold underline-offset-[10px] decoration-[3px] decoration-leaf hover:underline ${path === n.href ? "underline" : ""}`}>{n.label}</Link>
          ))}
          <a href={reserveUrl} target="_blank" rel="noopener noreferrer" className={`${pill} bg-white`}>Reserve<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={orderUrl} target="_blank" rel="noopener noreferrer" className={`${pill} bg-sun`}>Order online<span className="sr-only"> (opens in a new tab)</span></a>
        </nav>
        <button type="button" className="-mr-2 flex h-12 w-12 items-center justify-center md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="28" height="28" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l16 16M21 5L5 21" /> : <path d="M3 8h20M3 18h20" />}
          </svg>
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.25rem)] overflow-auto bg-sun md:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-4">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="display border-b-[3px] border-ink py-5 text-5xl">{n.label}</Link>
            ))}
            <a href={reserveUrl} target="_blank" rel="noopener noreferrer" className="mt-8 rounded-full border-[2.5px] border-ink bg-white px-6 py-4 text-center text-lg font-extrabold shadow-[4px_4px_0_#17150f]">Reserve a table</a>
            <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="mt-4 rounded-full border-[2.5px] border-ink bg-leaf px-6 py-4 text-center text-lg font-extrabold text-white shadow-[4px_4px_0_#17150f]">Order online</a>
          </nav>
        </div>
      )}
    </header>
  );
}
