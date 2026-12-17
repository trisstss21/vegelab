import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "sun" | "leaf" | "ink" | "paper";
  className?: string;
  size?: "md" | "lg";
};

const styles = {
  sun: "bg-sun text-ink",
  leaf: "bg-leaf text-white",
  ink: "bg-ink text-cream",
  paper: "bg-white text-ink",
};

export function Button({ href, children, variant = "sun", size = "md", className = "" }: Props) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full border-[2.5px] border-ink text-center font-extrabold tracking-wide shadow-[4px_4px_0_#17150f] transition-transform duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#17150f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none ${size === "lg" ? "min-h-14 px-8 text-lg" : "min-h-12 px-6 text-[0.95rem]"} ${styles[variant]} ${className}`;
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
