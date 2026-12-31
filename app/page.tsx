import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import ContactIcons from "@/components/ContactIcons";
import ExperienceList from "@/components/ExperienceList";
import Filmstrip from "@/components/Filmstrip";
import TechStack from "@/components/TechStack";
import ResearchArchive from "@/components/ResearchArchive";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <main>
      {/* INDEX */}
      <section id="index" className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pt-32">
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
          <Reveal delay={0.2} className="mt-12">
            <ContactIcons />
          </Reveal>
        </div>
        <div className="p-6 pt-0 md:p-4">
          <Placeholder label="Portrait (placeholder)" className="h-[70vh] w-full md:h-[calc(100vh-2rem)]" />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="min-h-screen border-t border-line px-6 pb-24 pt-32 md:px-10">
        <p className="label mb-4 text-muted">(02) Experience</p>
        <h2 className="mb-16 font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
          Where I&apos;ve <em>worked</em>
        </h2>
        <ExperienceList />
      </section>

      {/* PROJECTS */}
      <section id="projects" className="min-h-screen border-t border-line pt-32">
        <div className="px-6 md:px-10">
          <p className="label mb-4 text-muted">(03) Projects</p>
          <h2 className="font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
            Selected <em>work</em>
          </h2>
        </div>
        <Filmstrip />
        <TechStack />
      </section>

      {/* RESEARCH */}
      <section id="research" className="min-h-screen bg-[#0b0b0a] px-6 pb-24 pt-32 text-[#e9e6dc] md:px-10">
        <p className="label mb-4 text-white/40">(04) Archive / Research</p>
        <h2 className="mb-16 font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
          The <em>archive</em>
        </h2>
        <ResearchArchive />
      </section>
    </main>
  );
}
