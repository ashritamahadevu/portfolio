"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import Placeholder from "./Placeholder";
import { projects } from "@/lib/data";

const FRAME = 380;
const GAP = 72; // wide gaps, like frames hung on a gallery wall
const STEP = FRAME + GAP;

export default function Filmstrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [minX, setMinX] = useState(0);

  useEffect(() => {
    const measure = () => {
      const w = wrapRef.current?.clientWidth ?? 0;
      setMinX(-Math.max(0, projects.length * STEP - GAP - w));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const clamp = (v: number) => Math.min(0, Math.max(minX, v));
  const go = (dir: 1 | -1) =>
    animate(x, clamp(Math.round(x.get() / STEP) * STEP - dir * STEP), {
      type: "spring",
      stiffness: 200,
      damping: 30,
    });

  // Only horizontal gestures pan the strip; vertical scroll always scrolls the page.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      x.set(clamp(x.get() - e.deltaX));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  return (
    <div>
      <div ref={wrapRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
        <motion.ul
          style={{ x, gap: GAP }}
          drag="x"
          dragConstraints={{ left: minX, right: 0 }}
          dragElastic={0.08}
          className="flex w-max"
        >
          {projects.map((p) => (
            <li key={p.id} style={{ width: FRAME }} className="shrink-0 select-none">
              <div className="bg-[#141412] p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
                <div className="bg-[#f1efe9] p-5">
                  <Placeholder
                    label={`${p.title} — image`}
                    className="pointer-events-none aspect-[4/5] w-full"
                  />
                </div>
              </div>
              <div className="mt-6 flex items-baseline justify-between">
                <h2 className="font-serif text-3xl">{p.title}</h2>
                <span className="label text-muted">{p.id} / {String(projects.length).padStart(2, "0")}</span>
              </div>
              <p className="label mt-1 text-muted">{p.category} · {p.year}</p>
              <p className="mt-1 text-sm text-muted">{p.org}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-snug">
                {p.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="label rounded-full border border-line px-3 py-1">{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </motion.ul>
      </div>
      <div className="mt-14 flex gap-3">
        <button type="button" onClick={() => go(-1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Previous project">← Prev</button>
        <button type="button" onClick={() => go(1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Next project">Next →</button>
      </div>
    </div>
  );
}
