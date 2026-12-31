import type { Metadata } from "next";
import ExperienceList from "@/components/ExperienceList";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-32 md:px-10">
      <p className="label mb-4 text-muted">Experience</p>
      <h1 className="mb-16 font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
        Where I&apos;ve <em>worked</em>
      </h1>
      <ExperienceList />
    </main>
  );
}
