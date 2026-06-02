import { motion } from "framer-motion";
import { FEATURES } from "../data/content.js";
import { Sparkle } from "./Decor.jsx";

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink text-cream2 py-20 sm:py-24">
      <div className="pointer-events-none absolute top-16 left-[9%] hidden sm:block animate-floaty">
        <Sparkle size={44} fill="#BFA9F2" />
      </div>
      <div className="pointer-events-none absolute bottom-16 right-[9%] hidden sm:block">
        <Sparkle size={40} fill="#F6C445" />
      </div>

      <div className="wrap">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-cream2 text-[clamp(2.3rem,8vw,5rem)] max-w-[14ch] mx-auto mb-4"
        >
          A SMARTER WAY TO <span className="text-purple">GROW</span>
        </motion.h2>
        <p className="text-center text-mutedd max-w-[48ch] mx-auto mb-14">
          We don't hand you a generic plan. Every engagement is tailored, honest and built for the long run.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-[#252325] border border-white/10 rounded-[22px] p-7 hover:border-purple transition-colors"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl border-2 border-ink text-xl mb-5" style={{ background: f.color }}>
                {f.e}
              </span>
              <h3 className="text-white text-[1.2rem] mb-2.5">{f.title}</h3>
              <p className="text-[0.88rem] text-mutedd leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
