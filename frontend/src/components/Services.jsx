import { useRef } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "../data/content.js";
import { ServiceIcon } from "./Illustrations.jsx";
import { Triangle, Burst } from "./Decor.jsx";
import { useParallax } from "../hooks/useParallax.js";

export default function Services() {
  const ref = useRef(null);
  const triY = useParallax(ref, 40);
  const burstY = useParallax(ref, 70);

  return (
    <section id="services" ref={ref} className="relative overflow-hidden bg-ink text-cream2 py-20 sm:py-24">
      {/* headline + decor */}
      <div className="wrap relative text-center mb-12 sm:mb-16">
        <span className="section-tag !text-brandyellow">Our Services</span>
        <h2 className="text-[clamp(2.1rem,7vw,4.4rem)] text-cream2 mt-3 relative inline-block">
          <motion.span style={{ y: triY }} className="absolute -left-10 -top-6 hidden sm:block rotate-[-18deg]">
            <Triangle size={46} fill="#BFA9F2" />
          </motion.span>
          END-TO-END <span className="text-brandyellow">CONSULTING</span> SOLUTIONS
          <motion.span style={{ y: burstY }} className="absolute -right-12 -bottom-8 hidden sm:block">
            <Burst size={64} fill="#FF8C5A" />
          </motion.span>
        </h2>
      </div>

      {/* cards */}
      <div className="wrap grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        {SERVICES.map((s, i) => (
          <motion.article
            key={s.num}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -10, rotate: i % 2 ? 1.5 : -1.5 }}
            className="bg-cream2 rounded-[24px] p-7 sm:p-6 text-center shadow-soft"
          >
            <span className="block font-display font-bold text-[0.78rem] tracking-[0.12em] text-muted mb-3">
              {s.num}
            </span>
            <h3 className="text-ink text-[1.22rem] leading-tight mb-4 min-h-[2.4em] flex items-center justify-center">
              {s.title}
            </h3>
            <div className="h-16 grid place-items-center mb-4">
              <span
                className="grid place-items-center w-[68px] h-[68px] rounded-2xl border-2 border-ink"
                style={{ background: s.color }}
              >
                <ServiceIcon name={s.icon} size={40} />
              </span>
            </div>
            <p className="text-muted text-[0.86rem] leading-relaxed">{s.desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
