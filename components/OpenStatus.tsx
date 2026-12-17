"use client";
import { useEffect, useState } from "react";
import type { Hours } from "@/lib/types";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = (t: string) => { const [h, m] = t.split(":").map(Number); return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`; };

function compute(hours: Hours[], tz: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const cur = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const today = hours.find((h) => h.day === day);
  if (today && !today.closed && today.open && today.close && cur >= mins(today.open) && cur < mins(today.close)) {
    return `Open now, until ${fmt(today.close)}`;
  }
  if (today && !today.closed && today.open && cur < mins(today.open)) return `Closed now, opens today at ${fmt(today.open)}`;
  for (let i = 1; i <= 7; i++) {
    const name = DAYS[(DAYS.indexOf(day) + i) % 7];
    const h = hours.find((x) => x.day === name);
    if (h && !h.closed && h.open) return `Closed now, opens ${i === 1 ? "tomorrow" : name} at ${fmt(h.open)}`;
  }
  return "Closed now";
}

export function OpenStatus({ hours, tz, className = "" }: { hours: Hours[]; tz: string; className?: string }) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    const run = () => setText(compute(hours, tz));
    run();
    const id = setInterval(run, 60000);
    return () => clearInterval(id);
  }, [hours, tz]);
  return <span className={className} aria-live="polite">{text ?? "\u00A0"}</span>;
}
