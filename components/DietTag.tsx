import type { Tag } from "@/lib/types";

const META: Record<Tag, { text: string; cls: string; mark: string }> = {
  V: { text: "Vegan", cls: "bg-leaf text-white border-leaf", mark: "●" },
  VO: { text: "Vegan option", cls: "bg-white text-leaf-dark border-leaf", mark: "" },
  E: { text: "Egg", cls: "bg-white text-muted border-ink/30", mark: "" },
  D: { text: "Dairy", cls: "bg-white text-muted border-ink/30", mark: "" },
  S: { text: "Spicy", cls: "bg-white text-chilli border-chilli", mark: "▲" },
  C: { text: "Chef’s pick", cls: "bg-sun text-ink border-ink", mark: "★" },
};

export function DietTag({ tag }: { tag: Tag }) {
  const m = META[tag];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.66rem] font-extrabold uppercase tracking-wider ${m.cls}`}>
      {m.mark && <span aria-hidden="true">{m.mark}</span>}
      {m.text}
    </span>
  );
}
