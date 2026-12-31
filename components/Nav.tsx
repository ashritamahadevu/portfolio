"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { scrollToSection } from "@/lib/scroll";

export const sections = [
  { id: "index", label: "Index" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
];

export default function Nav() {
  const [active, setActive] = useState("index");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= mid) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 text-white mix-blend-difference md:px-10">
      <a href="#index" onClick={go("index")} className="font-serif text-2xl leading-none">
        {profile.name}
      </a>
      <nav className="flex gap-5 md:gap-8">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={go(s.id)}
            className={`label transition-opacity hover:opacity-100 ${active === s.id ? "underline underline-offset-4" : "opacity-60"}`}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
