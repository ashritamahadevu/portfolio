import { research } from "@/lib/data";

export default function Research() {
  return (
    <ul className="border-t border-white/20">
      {research.map((r) => (
        <li key={r.id} className="grid gap-6 border-b border-white/20 py-10 md:grid-cols-[6rem_1.4fr_1fr_auto] md:items-baseline md:gap-10">
          <span className="label text-white/40">{r.id}</span>
          <div>
            <h3 className="font-sans text-3xl font-semibold uppercase leading-none tracking-[-0.03em] md:text-5xl">{r.title}</h3>
            <p className="label mt-4 text-white/50">{r.venue} · {r.year}</p>
          </div>
          <div>
            <p className="max-w-sm text-base leading-snug text-white/70">{r.summary}</p>
            <p className="label mt-4 text-white/40">{r.status}</p>
          </div>
          <a
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="label whitespace-nowrap border-b border-white pb-1 transition-opacity hover:opacity-60"
          >
            Read on IEEE ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
