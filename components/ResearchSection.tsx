"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import Research from "./Research";

// Scrolling in: a black disc opens from the centre until the whole screen is black.
export default function ResearchSection() {
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "end end"] });
  const r = useTransform(scrollYProgress, [0.2, 0.72], [0, 78]);
  const clip = useMotionTemplate`circle(${r}% at 50% 50%)`;
  const ring = useTransform(scrollYProgress, [0.2, 0.72], [0.02, 3.2]);
  const ringOpacity = useTransform(scrollYProgress, [0.2, 0.3, 0.6, 0.72], [0, 1, 1, 0]);
  const word = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);
  const wordY = useTransform(scrollYProgress, [0.45, 0.7], [40, 0]);

  return (
    <section id="research" className="bg-[#0b0b0a] text-[#e9e6dc]">
      <div ref={wrap} className="relative h-[220vh] bg-background">
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div
            aria-hidden
            style={{ scale: ring, opacity: ringOpacity }}
            className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground"
          />
          <motion.div style={{ clipPath: clip }} className="absolute inset-0 flex items-center justify-center bg-[#0b0b0a]">
            <motion.p
              style={{ opacity: word, y: wordY }}
              className="px-6 text-center font-sans text-[clamp(3.5rem,15vw,14rem)] font-semibold uppercase leading-[0.85] tracking-[-0.05em] text-[#e9e6dc]"
            >
              Research
            </motion.p>
          </motion.div>
        </div>
      </div>
      <div className="px-6 pb-32 pt-10 md:px-10">
        <p className="label mb-10 text-white/40">(04) Research</p>
        <Research />
      </div>
    </section>
  );
}
