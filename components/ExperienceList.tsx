"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Placeholder from "./Placeholder";
import { experience } from "@/lib/data";

export default function ExperienceList() {
  const [active, setActive] = useState(0);
  const current = experience[active];

  return (
    <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
      <ul className="border-t border-line" onMouseLeave={() => setActive(0)}>
        {experience.map((e, i) => (
          <li key={e.id} className="border-b border-line">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 text-left transition-opacity ${i === active ? "opacity-100" : "opacity-40"}`}
            >
              <span className="label">{e.id}</span>
              <span>
                <span className="block font-serif text-3xl md:text-4xl">{e.company}</span>
                <span className="mt-1 block text-muted">{e.role}</span>
              </span>
              <span className="label">{e.period}</span>
            </button>
          </li>
        ))}
      </ul>

      <aside className="hidden md:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="border border-line bg-white/40 p-4"
            >
              <Placeholder label={`${current.company} logo / image`} className="mb-4 aspect-[4/3] w-full" />
              <p className="label mb-2 text-muted">{current.location} · {current.period}</p>
              <ul className="mb-4 list-disc space-y-2 pl-4 text-sm leading-snug">
                {current.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
              <ul className="flex flex-wrap gap-2">
                {current.tags.map((t) => (
                  <li key={t} className="label rounded-full border border-line px-3 py-1">{t}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </aside>
    </div>
  );
}
