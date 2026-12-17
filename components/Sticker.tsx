export function Sticker({ children, className = "", tone = "leaf" }: { children: React.ReactNode; className?: string; tone?: "leaf" | "sun" | "ink" }) {
  const t = { leaf: "bg-leaf text-white", sun: "bg-sun text-ink", ink: "bg-ink text-sun" }[tone];
  return (
    <div className={`display flex aspect-square w-28 -rotate-6 items-center justify-center rounded-full border-[2.5px] border-ink p-3 text-center text-[0.95rem] leading-[1.05] shadow-[4px_4px_0_#17150f] sm:w-32 sm:text-base ${t} ${className}`}>
      <span>{children}</span>
    </div>
  );
}
