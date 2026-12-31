import type { Metadata } from "next";
import ResearchArchive from "@/components/ResearchArchive";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0a] px-6 pb-24 pt-32 text-[#e9e6dc] md:px-10">
      <p className="label mb-4 text-white/40">Archive / Research</p>
      <h1 className="mb-16 font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
        The <em>archive</em>
      </h1>
      <ResearchArchive />
    </main>
  );
}
