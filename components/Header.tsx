"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our menu" },
  { href: "/cakes", label: "Cakes" },
  { href: "/functions", label: "Functions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit us" },
];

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
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_var(--color-line)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <div className="wrap flex h-[var(--header)] items-center justify-between gap-4">
        <Link href="/" aria-label="Vegelab home" className="flex items-center gap-3">
          <Image src="/images/vegelab-logo.png" alt="" width={96} height={96} priority className="h-[4.9rem] w-[4.9rem] lg:h-[6rem] lg:w-[6rem]" />
          <span className="display text-[2.2rem] leading-none text-forest lg:text-[2.6rem]">Vegelab</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
              className={`text-[0.95rem] font-semibold text-leaf-dark underline-offset-[10px] decoration-2 hover:underline ${path === n.href ? "underline" : ""}`}>{n.label}</Link>
          ))}
          <a href={reserveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-leaf px-5 py-2 text-[0.9rem] font-bold text-leaf-dark transition-colors hover:bg-leaf hover:text-white">Reserve<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-leaf bg-leaf px-5 py-2 text-[0.9rem] font-bold text-white transition-colors hover:bg-leaf-dark hover:border-leaf-dark">Order online<span className="sr-only"> (opens in a new tab)</span></a>
        </nav>
        <button type="button" className="-mr-2 flex h-12 w-12 items-center justify-center text-forest lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="28" height="28" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l16 16M21 5L5 21" /> : <path d="M3 8h20M3 18h20" />}
          </svg>
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-var(--header))] overflow-y-auto border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between gap-8 py-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-col">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? "page" : undefined}
                    className={`display flex min-h-[3.6rem] items-center text-[2.6rem] ${path === n.href ? "text-leaf" : "text-forest"}`}>{n.label}</Link>
                ))}
              </div>
              <div aria-hidden="true" className="nav-plate"><Image src="/images/plates/P3.webp" alt="" fill sizes="12rem" loading="eager" className="object-contain" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a href={reserveUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center rounded-full border-2 border-leaf px-3 text-center font-bold text-leaf-dark">Reserve</a>
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center rounded-full border-2 border-leaf bg-leaf px-3 text-center font-bold text-white">Order online</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
