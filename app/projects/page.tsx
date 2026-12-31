import type { Metadata } from "next";
import Filmstrip from "@/components/Filmstrip";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main className="flex min-h-screen flex-col justify-center overflow-hidden pb-12 pt-28">
      <div className="mb-8 px-6 md:px-10">
        <p className="label mb-3 text-muted">Projects</p>
        <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] leading-none">
          Selected <em>work</em>
        </h1>
      </div>
      <Filmstrip />
    </main>
  );
}
