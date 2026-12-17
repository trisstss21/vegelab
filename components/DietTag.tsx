import type { Tag } from "@/lib/types";

const META: Record<Tag, { text: string; cls: string }> = {
  V: { text: "Vegan", cls: "bg-leaf text-white border-leaf" },
  VO: { text: "Vegan option", cls: "text-leaf-dark border-leaf" },
  E: { text: "Egg", cls: "text-muted border-line" },
  D: { text: "Dairy", cls: "text-muted border-line" },
  S: { text: "Spicy", cls: "text-chilli border-chilli/60" },
  C: { text: "Chef’s pick", cls: "bg-forest text-gold border-forest" },
};

export function DietTag({ tag }: { tag: Tag }) {
  const m = META[tag];
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[0.66rem] font-bold uppercase tracking-wider ${m.cls}`}>
      {m.text}
    </span>
  );
}
