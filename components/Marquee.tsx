export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={t + i} className="display flex items-center whitespace-nowrap px-6 text-2xl sm:text-3xl">
          {t}<span aria-hidden="true" className="ml-12 text-sun">✱</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-leaf py-3 text-white on-leaf">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </div>
  );
}
