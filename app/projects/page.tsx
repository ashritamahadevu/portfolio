import type { Metadata } from "next";
import Filmstrip from "@/components/Filmstrip";
import TechStack from "@/components/TechStack";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main>
      {/* Gallery wall: generous margins around the filmstrip */}
      <div className="px-4 pb-8 pt-24 md:px-10 md:pt-28">
        <div className="bg-[#e7e4db] px-6 pb-20 pt-16 md:px-20 md:pb-28 md:pt-24">
          <div className="mb-16 flex flex-col gap-3 md:mb-24">
            <p className="label text-muted">Projects — Exhibition</p>
            <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
              Selected <em>work</em>
            </h1>
          </div>
          <Filmstrip />
        </div>
      </div>
      <TechStack />
    </main>
  );
}
