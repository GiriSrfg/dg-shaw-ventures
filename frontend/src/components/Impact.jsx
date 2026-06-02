import { useRef } from "react";
import { motion } from "framer-motion";
import { METRICS } from "../data/content.js";
import { Sparkle, Squiggle } from "./Decor.jsx";
import { useParallax } from "../hooks/useParallax.js";

export default function Impact() {
  const ref = useRef(null);
  const y1 = useParallax(ref, 50);

  return (
    <section ref={ref} className="relative overflow-hidden py-20 sm:py-24">
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute top-28 left-[5%] hidden sm:block -rotate-12 animate-floaty">
        <Sparkle size={42} fill="#BFA9F2" />
      </motion.div>
      <div className="pointer-events-none absolute top-24 right-[8%] hidden sm:block">
        <Squiggle width={56} />
      </div>

      <div className="wrap">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-[clamp(2.6rem,12vw,6.4rem)] leading-[0.92] mb-3"
        >
          GROWTH{" "}
          <span className="text-transparent [-webkit-text-stroke:2px_#1B1A1C]">BUILDS</span> SUCCESS
        </motion.h2>
        <p className="text-center text-muted max-w-[50ch] mx-auto mb-14 text-[1.05rem]">
          D&amp;G Shaw Ventures brings the insight, experience and follow-through to turn good decisions into real,
          measurable wins.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-[1040px] mx-auto">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border-2 border-ink rounded-[24px] p-7 sm:p-8 shadow-hard lg:[transform:rotate(var(--r))_translateY(var(--ty))]"
              style={{ background: m.bg, "--r": m.rot, "--ty": m.ty }}
            >
              <div className="font-display font-extrabold text-[2.6rem] sm:text-[3rem] leading-none tracking-tight">
                {m.big}
              </div>
              <div className="font-semibold mt-1.5 text-[0.95rem]">{m.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
