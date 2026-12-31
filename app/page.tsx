import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <main className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <section className="flex flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pt-32">
        <Reveal>
          <p className="label text-muted">{profile.role} — {profile.location}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-serif text-[clamp(3.5rem,9vw,8rem)] leading-[0.9] tracking-tight">
            Design<br />
            <em>meets</em> code.
          </h1>
          <p className="mt-8 max-w-sm text-lg leading-snug text-muted">{profile.tagline}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {[
              ["/experience", "Experience"],
              ["/projects", "Projects"],
              ["/research", "Research"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="label border-b border-foreground pb-1 transition-opacity hover:opacity-60">
                  {label} →
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="p-6 pt-0 md:sticky md:top-0 md:h-screen md:p-4">
        <Placeholder label="Portrait / hero image (placeholder)" className="h-[70vh] w-full md:h-full" />
      </section>
    </main>
  );
}
