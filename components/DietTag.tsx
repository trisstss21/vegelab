import type { Tag } from "@/lib/types";

const META: Record<Tag, { text: string; cls: string }> = {
  V: { text: "Vegan", cls: "bg-accent text-white border-accent" },
  VO: { text: "Vegan option", cls: "text-accent border-accent" },
  E: { text: "Egg", cls: "text-muted border-line" },
  D: { text: "Dairy", cls: "text-muted border-line" },
  S: { text: "Spicy", cls: "text-chilli border-chilli/60" },
  C: { text: "Chef’s pick", cls: "text-ink border-ink/50" },
};

export function DietTag({ tag }: { tag: Tag }) {
  const m = META[tag];
  return (
    <span className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 text-[0.66rem] font-semibold uppercase tracking-wider ${m.cls}`}>
      {m.text}
    </span>
  );
}
