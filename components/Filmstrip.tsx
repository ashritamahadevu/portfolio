"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Placeholder from "./Placeholder";
import { projects } from "@/lib/data";

const THUMB_W = 130;
const THUMB_H = 190;
const ACTIVE_W = 290;
const ACTIVE_H = 380;
const GAP = 16;
const SPAN = 7; // frames rendered on each side of the active one
const INTERVAL = 3800;

const n = projects.length;
const mod = (v: number) => ((v % n) + n) % n;

// x offset (from the centre line) of the left edge of the frame d steps from active
function xFor(d: number) {
  if (d === 0) return -ACTIVE_W / 2;
  if (d > 0) return ACTIVE_W / 2 + GAP + (d - 1) * (THUMB_W + GAP);
  return -(ACTIVE_W / 2 + GAP + (-d - 1) * (THUMB_W + GAP) + THUMB_W);
}

export default function Filmstrip() {
  // `pos` grows without bound so the strip revolves forever in either direction.
  const [pos, setPos] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setPos((p) => p + 1), INTERVAL);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setPos((p) => p + 1);
      if (e.key === "ArrowLeft") setPos((p) => p - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const p = projects[mod(pos)];
  const slots = Array.from({ length: SPAN * 2 + 1 }, (_, i) => pos - SPAN + i);

  return (
    <div className="px-6 pb-20 pt-16 md:px-10 md:pt-24">
      <div className="mb-10 min-h-[7rem] md:grid md:grid-cols-2 md:gap-10">
        <div className="label leading-relaxed">
          <p>({p.id})</p>
          <p className="mt-3 text-sm uppercase">{p.title}</p>
          <p className="text-muted">{p.org}</p>
          <p className="text-muted">{p.category}, {p.year}</p>
        </div>
        <p className="mt-4 max-w-sm text-sm leading-snug md:mt-0">{p.blurb}</p>
      </div>

      <motion.div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50) setPos((v) => v + 1);
          else if (info.offset.x > 50) setPos((v) => v - 1);
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 30) setPos((v) => v + Math.sign(e.deltaX));
        }}
        className="relative cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        style={{ height: ACTIVE_H + 8 }}
      >
        {slots.map((v) => {
          const d = v - pos;
          const isActive = d === 0;
          const h = isActive ? ACTIVE_H : THUMB_H;
          const proj = projects[mod(v)];
          return (
            <motion.div
              key={v}
              initial={false}
              animate={{ x: xFor(d), y: -h / 2, width: isActive ? ACTIVE_W : THUMB_W, height: h }}
              transition={{ type: "spring", stiffness: 140, damping: 26 }}
              className="absolute left-1/2 top-1/2 select-none"
            >
              <button type="button" onClick={() => setPos(v)} aria-label={`Show ${proj.title}`} className="block h-full w-full">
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
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-10 flex items-center justify-between">
        <p className="label text-muted">{String(mod(pos) + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {p.tags.join(" · ")}</p>
        <div className="flex gap-3">
          <button type="button" onClick={() => setPos((v) => v - 1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Previous project">← Prev</button>
          <button type="button" onClick={() => setPos((v) => v + 1)} className="label rounded-full border border-foreground px-5 py-2 transition-colors hover:bg-foreground hover:text-background" aria-label="Next project">Next →</button>
        </div>
      </div>
    </div>
  );
}
