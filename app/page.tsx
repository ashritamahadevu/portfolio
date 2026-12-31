import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import ContactIcons from "@/components/ContactIcons";
import ExperienceList from "@/components/ExperienceList";
import Filmstrip from "@/components/Filmstrip";
import Heading from "@/components/Heading";
import TechStack from "@/components/TechStack";
import ResearchSection from "@/components/ResearchSection";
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
        <Heading className="mb-14">Paid to tinker</Heading>
        <ExperienceList />
      </section>

      {/* PROJECTS */}
      <section id="projects" className="min-h-screen border-t border-line pt-32">
        <div className="px-6 md:px-10">
          <p className="label mb-4 text-muted">(03) Projects</p>
          <Heading>Stuff I made</Heading>
        </div>
        <Filmstrip />
        <TechStack />
      </section>

      {/* RESEARCH */}
      <ResearchSection />
    </main>
  );
}
