"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import Placeholder from "./Placeholder";
import { projects } from "@/lib/data";

const FRAME = 360; // frame width
const GAP = 24;
const STEP = FRAME + GAP;

export default function Filmstrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [minX, setMinX] = useState(0);

  useEffect(() => {
    const measure = () => {
      const w = wrapRef.current?.clientWidth ?? 0;
      const total = projects.length * STEP - GAP + 80; // + side padding
      setMinX(-Math.max(0, total - w));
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

  // Vertical wheel / trackpad scroll pans the strip horizontally.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      e.preventDefault();
      x.set(clamp(x.get() - d));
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
          className="flex w-max px-6 md:px-10"
        >
          {projects.map((p) => (
            <li key={p.id} style={{ width: FRAME }} className="shrink-0 select-none">
              <div className="border-y-[10px] border-[#141412] bg-[#141412] p-0">
                <Placeholder
                  label={`${p.title} — image`}
                  tone="dark"
                  className="pointer-events-none aspect-[4/5] w-full"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <h2 className="font-serif text-2xl">{p.title}</h2>
                <span className="label text-muted">{p.id} / {String(projects.length).padStart(2, "0")}</span>
              </div>
              <p className="label mt-1 text-muted">{p.category} · {p.year}</p>
              <p className="mt-2 text-sm leading-snug">{p.blurb}</p>
            </li>
          ))}
        </motion.ul>
      </div>
      <div className="mt-8 flex gap-3 px-6 md:px-10">
        <button type="button" onClick={() => go(-1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Previous project">← Prev</button>
        <button type="button" onClick={() => go(1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Next project">Next →</button>
      </div>
    </div>
  );
}
