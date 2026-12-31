import Heading from "./Heading";
import { techStack } from "@/lib/data";

// A typographic ledger: one row per group, items set as running text.
export default function TechStack() {
  return (
    <section className="px-6 py-24 md:px-10">
      <p className="label mb-4 text-muted">Tech stack</p>
      <Heading className="mb-14">Tools I reach for</Heading>
      <dl className="border-t border-foreground">
        {techStack.map((g) => (
          <div key={g.group} className="grid gap-3 border-b border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
            <dt className="label pt-1">{g.group}</dt>
            <dd className="text-xl leading-snug tracking-tight md:text-2xl">
              {g.items.map((t, i) => (
                <span key={t}>
                  <span className="text-foreground/70 transition-colors hover:text-foreground">{t}</span>
                  {i < g.items.length - 1 && <span className="mx-2 text-muted/50">/</span>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
