import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import TechStack from "@/components/TechStack";
import { education, experience, profile } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <section className="flex flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pt-32">
          <Reveal>
            <p className="label text-muted">{profile.role} — {profile.location}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.9] tracking-tight">
              Ashrita<br />
              <em>Mahadevu</em>
            </h1>
            <p className="mt-8 max-w-sm text-lg leading-snug text-muted">{profile.tagline}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              {[["/experience", "Experience"], ["/projects", "Projects"], ["/research", "Research"]].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="label border-b border-foreground pb-1 transition-opacity hover:opacity-60">
                    {label} →
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section className="p-6 pt-0 md:p-4">
          <Placeholder label="Portrait (placeholder)" className="h-[70vh] w-full md:h-[calc(100vh-2rem)]" />
        </section>
      </div>

      <section className="grid gap-10 border-t border-line px-6 py-24 md:grid-cols-[1fr_2fr] md:px-10">
        <p className="label text-muted">Education</p>
        <div>
          <h2 className="font-serif text-4xl md:text-5xl">{education.school}</h2>
          <p className="mt-3 text-lg">{education.degree}</p>
          <p className="label mt-3 text-muted">Graduating {education.graduation} · GPA {education.gpa}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {education.courses.map((c) => (
              <li key={c} className="rounded-full border border-line px-3 py-1.5 text-sm">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-10 border-t border-line px-6 py-24 md:grid-cols-[1fr_2fr] md:px-10">
        <p className="label text-muted">Experience</p>
        <ul>
          {experience.map((e) => (
            <li key={e.id} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-line py-5 first:pt-0">
              <span>
                <span className="block font-serif text-3xl">{e.company}</span>
                <span className="text-muted">{e.role}</span>
              </span>
              <span className="label">{e.period}</span>
            </li>
          ))}
          <li className="pt-6">
            <Link href="/experience" className="label border-b border-foreground pb-1">Full details →</Link>
          </li>
        </ul>
      </section>

      <div className="border-t border-line">
        <TechStack />
      </div>

      <section className="border-t border-line px-6 py-24 md:px-10">
        <p className="label mb-4 text-muted">Contact</p>
        <h2 className="mb-12 font-serif text-[clamp(2.5rem,7vw,6rem)] leading-none">
          Let&apos;s <em>talk</em>
        </h2>
        <ul className="max-w-2xl">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                className="grid grid-cols-[6rem_1fr_auto] items-baseline gap-4 border-t border-line py-5 transition-opacity hover:opacity-60">
                <span className="label text-muted">{l.label}</span>
                <span className="text-lg md:text-xl">{l.value}</span>
                <span>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
