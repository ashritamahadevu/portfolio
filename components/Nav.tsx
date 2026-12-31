"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Index" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 text-white mix-blend-difference md:px-10">
      <Link href="/" className="font-serif text-2xl leading-none">
        {profile.name}
      </Link>
      <nav className="flex gap-5 md:gap-8">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`label transition-opacity hover:opacity-100 ${active ? "opacity-100 underline underline-offset-4" : "opacity-60"}`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
