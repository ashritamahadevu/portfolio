import { techStack } from "@/lib/data";

export default function TechStack() {
  return (
    <section className="px-6 py-24 md:px-10">
      <p className="label mb-4 text-muted">Tech stack</p>
      <h2 className="mb-14 font-serif text-[clamp(2.5rem,6vw,5rem)] leading-none">
        Tools I <em>build</em> with
      </h2>
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {techStack.map((g) => (
          <div key={g.group} className="border-t border-line pt-4">
            <h3 className="label mb-4">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1.5 text-sm transition-colors hover:bg-foreground hover:text-background">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
