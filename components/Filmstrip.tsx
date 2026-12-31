"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import Placeholder from "./Placeholder";
import { projects } from "@/lib/data";

const THUMB_W = 130;
const THUMB_H = 190;
const ACTIVE_W = 290;
const ACTIVE_H = 380;
const GAP = 16;

export default function Filmstrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const measure = () => setWidth(wrapRef.current?.clientWidth ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Keep the active frame centered.
  useEffect(() => {
    const before = active * (THUMB_W + GAP);
    animate(x, width / 2 - (before + ACTIVE_W / 2), { type: "spring", stiffness: 160, damping: 26 });
  }, [active, width, x]);

  const go = (i: number) => setActive(Math.max(0, Math.min(projects.length - 1, i)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(active + 1);
      if (e.key === "ArrowLeft") go(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Sideways trackpad swipes change the active frame; vertical scroll stays with the page.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let lock = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (lock || Math.abs(e.deltaX) < 8) return;
      lock = true;
      setActive((a) => Math.max(0, Math.min(projects.length - 1, a + Math.sign(e.deltaX))));
      setTimeout(() => (lock = false), 350);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const p = projects[active];

  return (
    <div className="px-6 pb-20 pt-16 md:px-10 md:pt-24">
      <div className="mb-10 grid gap-6 md:grid-cols-[1fr_1fr] md:gap-10">
        <div className="label leading-relaxed">
          <p>({p.id})</p>
          <p className="mt-3 max-w-xs">{p.title}</p>
          <p className="max-w-xs text-muted">{p.org}</p>
          <p className="text-muted">{p.category}, {p.year}</p>
        </div>
        <ul className="max-w-md list-disc space-y-1.5 pl-4 text-sm leading-snug">
          {p.bullets.map((b) => (<li key={b}>{b}</li>))}
        </ul>
      </div>

      <div ref={wrapRef} className="cursor-grab overflow-hidden active:cursor-grabbing" style={{ height: ACTIVE_H + 8 }}>
        <motion.ul
          style={{ x, gap: GAP }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) go(active + 1);
            else if (info.offset.x > 50) go(active - 1);
            else go(active);
          }}
          className="flex h-full w-max items-center"
        >
          {projects.map((proj, i) => {
            const isActive = i === active;
            return (
              <motion.li
                key={proj.id}
                animate={{ width: isActive ? ACTIVE_W : THUMB_W, height: isActive ? ACTIVE_H : THUMB_H }}
                transition={{ type: "spring", stiffness: 160, damping: 26 }}
                className="shrink-0 select-none"
              >
                <button type="button" onClick={() => go(i)} aria-label={`Show ${proj.title}`} className="block h-full w-full">
                  {"image" in proj && proj.image === "drawbridge" ? (
                    <div className="pointer-events-none relative flex h-full w-full flex-col justify-center gap-[8%] overflow-hidden bg-[#e4ece6]">
                      {/* Pixel-art scenes from drawbrdge.com */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/drawbridge/hills540.png" alt="DrawBridge: castle on hills" draggable={false} className="h-[38%] w-full object-cover object-right [image-rendering:pixelated]" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/drawbridge/bridge540.png" alt="DrawBridge: bridge over a river" draggable={false} className="h-[38%] w-full object-cover [image-rendering:pixelated]" />
                    </div>
                  ) : (
                    <Placeholder label={proj.title} className="pointer-events-none h-full w-full" />
                  )}
                </button>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <ul className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="label rounded-full border border-line px-3 py-1">{t}</li>
          ))}
        </ul>
        <div className="flex gap-3">
          <button type="button" onClick={() => go(active - 1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Previous project">← Prev</button>
          <button type="button" onClick={() => go(active + 1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Next project">Next →</button>
        </div>
      </div>
    </div>
  );
}
