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
  primary: "bg-leaf text-white border-2 border-leaf hover:bg-leaf-dark hover:border-leaf-dark",
  outline: "border-2 border-leaf text-leaf-dark hover:bg-leaf hover:text-white",
  light: "bg-paper text-forest border-2 border-paper hover:bg-white hover:border-white",
  "outline-light": "border-2 border-paper/70 text-paper hover:bg-paper hover:text-forest",
};

export function Button({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  const cls = `inline-flex items-center justify-center rounded-full text-center font-bold tracking-wide transition-colors duration-200 ${size === "lg" ? "min-h-14 px-9 text-base" : "min-h-12 px-7 text-[0.95rem]"} ${styles[variant]} ${className}`;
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
