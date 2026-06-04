import { useRef } from "react";
import { motion } from "framer-motion";
import { Sparkle, Triangle, Squiggle } from "./Decor.jsx";
import { useParallax } from "../hooks/useParallax.js";

export default function FinalCTA({ onBook }) {
  const ref = useRef(null);
  const y = useParallax(ref, 60);

  return (
    <section id="cta" ref={ref} className="relative overflow-hidden bg-ink text-cream2 py-24 sm:py-28 text-center">
      <motion.div style={{ y }} className="pointer-events-none absolute top-12 left-[8%] hidden sm:block -rotate-6 animate-floaty">
        <Sparkle size={46} fill="#F6C445" />
      </motion.div>
      <div className="pointer-events-none absolute top-16 right-[9%] hidden sm:block rotate-[14deg]">
        <Triangle size={36} fill="#FF8C5A" />
      </div>
      <div className="pointer-events-none absolute bottom-16 left-[14%] hidden sm:block">
        <Squiggle width={58} stroke="#BFA9F2" />
      </div>

      <div className="wrap">
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-cream2 text-[clamp(2.7rem,12vw,6.6rem)] leading-[0.94] mb-9"
        >
          LET'S BUILD YOUR <span className="text-brandyellow">SUCCESS</span>
        </motion.h2>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <button onClick={onBook} className="btn btn-yellow w-full sm:w-auto">Book Consultation →</button>
          <a
            href="https://wa.me/919738774023"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-light w-full sm:w-auto"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
