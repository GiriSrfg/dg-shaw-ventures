import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, FileText, Presentation, Sparkles } from "lucide-react";
import { PRODUCT } from "../data/content.js";
import Reveal from "./Reveal.jsx";

const SUITE_ICONS = {
  deck: Presentation,
  career: FileText,
  business: Briefcase,
  social: Sparkles,
};

const Tick = () => (
  <span className="grid place-items-center w-6 h-6 shrink-0 rounded-full bg-brandyellow border-2 border-ink text-xs">
    ✓
  </span>
);

export default function Products() {
  return (
    <section id="products" className="py-16 sm:py-20">
      <div className="wrap">
        <Reveal className="grid lg:grid-cols-[1.05fr_.95fr] gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
          <div>
            <span className="section-tag">{PRODUCT.tag}</span>
            <h2 className="text-[clamp(2.1rem,6.5vw,4rem)] mt-2 leading-[0.95]">
              VISUALWORKS<span className="text-orange">.AI</span>
            </h2>
          </div>
          <p className="text-muted text-[1.02rem] max-w-[48ch]">{PRODUCT.lead}</p>
        </Reveal>

        <Reveal className="bg-white border-2 border-ink rounded-[26px] p-7 sm:p-10 shadow-hard mb-8">
          <div className="grid lg:grid-cols-[1.25fr_.75fr] gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 font-semibold text-[0.78rem] sm:text-[0.82rem] text-ink bg-cream border border-ink/20 rounded-full px-4 py-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-purple shrink-0" />
                {PRODUCT.tagline}
              </span>
              <h3 className="text-2xl sm:text-3xl mb-3">{PRODUCT.name}</h3>
              <p className="text-muted text-[0.98rem] leading-relaxed mb-6 max-w-[58ch]">
                {PRODUCT.description}
              </p>

              <ul className="flex flex-col gap-3 mb-7">
                {PRODUCT.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-semibold text-[0.95rem]">
                    <Tick />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href={PRODUCT.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-yellow inline-flex items-center gap-2"
                >
                  Explore visualworks.ai
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            <div className="bg-cream2 border-2 border-ink rounded-[22px] p-6 sm:p-7 shadow-hardsm">
              <div className="font-display font-bold text-[0.78rem] tracking-[0.14em] uppercase text-orange mb-2">
                Visual Intelligence Platform
              </div>
              <div className="font-display font-extrabold text-2xl sm:text-[1.7rem] leading-tight mb-4">
                One sentence in. Ready-to-use visuals out.
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Pitch Decks",
                  "Résumés",
                  "Reports",
                  "Certificates",
                  "Business Cards",
                  "Brochures",
                  "Menus",
                  "Banners",
                  "Posts & Stories",
                  "Invites",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.78rem] font-semibold bg-white border border-ink/25 rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PRODUCT.suites.map((suite, i) => {
            const Icon = SUITE_ICONS[suite.icon] || Sparkles;
            return (
              <motion.a
                key={suite.title}
                href={PRODUCT.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="bg-white border-2 border-ink rounded-[22px] p-6 shadow-hardsm flex flex-col justify-between transition-colors hover:bg-cream2"
              >
                <div>
                  <span
                    className="grid place-items-center w-12 h-12 rounded-2xl border-2 border-ink mb-4"
                    style={{ background: suite.color }}
                  >
                    <Icon size={22} className="text-ink" />
                  </span>
                  <h3 className="text-[1.15rem] leading-tight mb-2">{suite.title}</h3>
                  <p className="text-muted text-[0.88rem] leading-relaxed">{suite.desc}</p>
                </div>
                <span className="mt-5 font-display font-bold text-[0.84rem] inline-flex items-center gap-1.5 text-ink">
                  Try in app <ArrowUpRight size={15} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
