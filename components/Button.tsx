import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "outline-light";
  className?: string;
  size?: "md" | "lg";
};

const styles = {
  primary: "bg-accent text-white border border-accent hover:bg-accent-dark hover:border-accent-dark",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink border border-paper hover:bg-white",
  "outline-light": "border border-paper/60 text-paper hover:bg-paper hover:text-ink",
};

export function Button({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  const cls = `inline-flex items-center justify-center rounded-[3px] text-center font-semibold tracking-wide transition-colors duration-200 ${size === "lg" ? "min-h-14 px-8 text-base" : "min-h-12 px-6 text-[0.95rem]"} ${styles[variant]} ${className}`;
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        {web && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return <Link href={href} className={cls}>{children}</Link>;
}
