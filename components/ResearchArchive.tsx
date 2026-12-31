"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { research } from "@/lib/data";

export default function ResearchArchive() {
  const [open, setOpen] = useState<string | null>(research[0].id);

  return (
    <ul className="border-t border-white/15 font-mono">
      {research.map((r) => {
        const isOpen = open === r.id;
        return (
          <li key={r.id} className="border-b border-white/15">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : r.id)}
              className="grid w-full grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 py-5 text-left transition-colors hover:text-white md:grid-cols-[6rem_1fr_10rem_6rem]"
            >
              <span className="label text-white/40">{r.id}</span>
              <span className="font-serif text-2xl normal-case md:text-3xl">{r.title}</span>
              <span className="label hidden text-white/50 md:block">{r.venue}</span>
              <span className="label text-right text-white/50">{r.year}</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-4 pb-8 md:grid-cols-[6rem_1fr]">
                    <span />
                    <div>
                      <p className="label mb-4 text-white/50">{r.lab}</p>
                      <ul className="mb-5 max-w-2xl list-disc space-y-2 pl-4 font-sans text-base leading-snug text-white/70">
                        {r.bullets.map((b) => (<li key={b}>{b}</li>))}
                      </ul>
                      <p className="label mb-3 text-white/40">Status: {r.status}</p>
                      <ul className="flex flex-wrap gap-2">
                        {r.tags.map((t) => (
                          <li key={t} className="label rounded-full border border-white/20 px-3 py-1">{t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
