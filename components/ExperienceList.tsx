"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ExperienceList() {
  const [active, setActive] = useState(0);
  const total = experience.length;
  const cur = experience[active];
  const go = (i: number) => setActive((i + total) % total);

  return (
    <div>
      <p className="label mb-10 text-muted">
        (01) Experience · Internships &amp; roles · 2024 — 2026
      </p>

      <div className="grid gap-12 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
        {/* Role index */}
        <div>
          <ul className="border-t border-line">
            {experience.map((e, i) => (
              <li key={e.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => go(i)}
                  onMouseEnter={() => setActive(i)}
                  className="group grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-3 py-4 text-left"
                >
                  <span className="label text-muted">{pad(i + 1)}</span>
                  <span className={`text-4xl leading-none tracking-tight transition-colors md:text-5xl ${i === active ? "text-foreground" : "text-muted/60 group-hover:text-muted"}`}>
                    {e.company}
                  </span>
                  <span className="label text-muted">{e.year}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[16rem] text-sm leading-snug text-muted">
            Select a role to preview the work, the numbers, and the stack.
          </p>
        </div>

        {/* Preview */}
        <div className="min-h-[34rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={cur.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <div className="-rotate-[1.2deg] bg-[#dcd9d0] p-8 md:p-10">
                <div className="flex items-start justify-between">
                  {/* Logo placeholder — swap for the real mark in /public */}
                  <span className="text-4xl font-bold tracking-tight md:text-5xl">{cur.company}</span>
                  <span className="label text-muted">({pad(active + 1)}) {cur.company}</span>
                </div>
                <p className="mt-10 font-serif text-[clamp(4rem,10vw,8.5rem)] italic leading-none tracking-tight">
                  {cur.stat}
                </p>
                <p className="label mt-6 text-[0.625rem] text-muted">{cur.statLabel}</p>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {cur.highlights.map((h) => (
                    <p key={h} className="border-t border-foreground/20 pt-3 text-xs leading-snug">
                      {h}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.2fr_auto]">
                <div>
                  <p className="text-2xl">{cur.company}</p>
                  <p className="label mt-1 text-[0.625rem] text-muted">{cur.role}</p>
                </div>
                <p className="text-xs leading-snug">{cur.summary}</p>
                <div className="label text-[0.625rem] leading-relaxed">
                  <p className="text-muted">Stack</p>
                  <p>{cur.stack.join(" · ")}</p>
                  <p className="mt-2 text-muted">When</p>
                  <p>{cur.period} · {cur.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-3 items-center">
        <button type="button" onClick={() => go(active - 1)} className="label justify-self-start transition-opacity hover:opacity-60">(Prev)</button>
        <span className="label justify-self-center">{pad(active + 1)} / {pad(total)}</span>
        <button type="button" onClick={() => go(active + 1)} className="label justify-self-end transition-opacity hover:opacity-60">(Next)</button>
      </div>
    </div>
  );
}
