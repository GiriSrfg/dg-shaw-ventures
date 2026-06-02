import { useRef } from "react";
import { motion } from "framer-motion";
import { useParallax } from "../hooks/useParallax.js";
import { HeroArt } from "./Illustrations.jsx";
import { Sparkle, Squiggle, Triangle, Star } from "./Decor.jsx";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero({ onBook }) {
  const ref = useRef(null);
  const artY = useParallax(ref, 46);
  const sparkY = useParallax(ref, 90);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* floating decor */}
      <motion.div style={{ y: sparkY }} className="pointer-events-none absolute top-14 left-[2%] hidden sm:block animate-floaty">
        <Sparkle size={40} fill="#BFA9F2" />
      </motion.div>
      <div className="pointer-events-none absolute bottom-32 left-0 hidden sm:block -rotate-12">
        <Squiggle width={56} />
      </div>

      <div className="wrap grid lg:grid-cols-[1.04fr_.96fr] gap-6 lg:gap-8 items-center">
        {/* copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 font-semibold text-[0.78rem] sm:text-[0.82rem] text-muted bg-white border border-black/10 rounded-full px-4 py-2 mb-5"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-orange shrink-0" />
            Finance · Real Estate · Education · Tech · Marketing
          </motion.span>

          <h1 className="font-display font-extrabold leading-[0.86] text-[clamp(3.1rem,13vw,6.6rem)]">
            <motion.span variants={item} className="flex items-center gap-2 -rotate-[1.5deg] origin-left">
              GROWTH <Triangle size={"0.72em"} className="translate-y-[-.05em]" />
            </motion.span>
            <motion.span variants={item} className="flex items-center gap-2 rotate-[1deg] translate-x-1 origin-left">
              <Star size={"0.68em"} fill="#BFA9F2" /> POWERS
            </motion.span>
            <motion.span variants={item} className="block -rotate-[.6deg] origin-left">
              SUCCESS
            </motion.span>
          </h1>

          <motion.p variants={item} className="text-[1.05rem] sm:text-[1.1rem] text-muted max-w-[44ch] mt-6 mb-8 leading-relaxed">
            D&amp;G Shaw Ventures helps businesses, investors, students and professionals win — through expert
            consulting in Finance, Real Estate, Education, Technology and Digital Marketing.
          </motion.p>

          <motion.div variants={item} className="flex flex-col xs:flex-row sm:flex-row gap-3 sm:gap-4">
            <button onClick={onBook} className="btn btn-yellow w-full sm:w-auto">Book Consultation →</button>
            <a href="#services" className="btn btn-ghost w-full sm:w-auto">Explore Services</a>
          </motion.div>
        </motion.div>

        {/* illustration with parallax */}
        <motion.div
          style={{ y: artY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 max-w-[420px] sm:max-w-[460px] mx-auto w-full"
        >
          <HeroArt />
        </motion.div>
      </div>
    </section>
  );
}
