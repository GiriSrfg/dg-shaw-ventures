import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "../data/content.js";

export default function Partners() {
  const trackRef = useRef(null);

  const scrollByCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-card]");
    const amount = card ? card.offsetWidth + 24 : 340;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="overflow-hidden pt-8 pb-20 sm:pb-24">
      <div className="wrap flex justify-between items-end gap-6 flex-wrap mb-9">
        <div>
          <span className="section-tag">Our Clients</span>
          <h2 className="text-[clamp(2.1rem,6vw,4.2rem)] mt-2">SUCCESS STORIES</h2>
          <p className="text-muted max-w-[46ch] mt-2">
            From fast-growing startups to established brands — hear directly from clients about the outcomes we've created.
          </p>
        </div>
        <div className="hidden sm:flex gap-3">
          <button onClick={() => scrollByCard(-1)} aria-label="Previous" className="w-12 h-12 rounded-full border-2 border-ink bg-white grid place-items-center shadow-hardsm hover:bg-brandyellow transition active:translate-x-[1px] active:translate-y-[1px]">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => scrollByCard(1)} aria-label="Next" className="w-12 h-12 rounded-full border-2 border-ink bg-white grid place-items-center shadow-hardsm hover:bg-brandyellow transition active:translate-x-[1px] active:translate-y-[1px]">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory px-5 sm:px-7 pb-7 [scroll-padding-left:1.25rem] sm:[scroll-padding-left:1.75rem]"
      >
        {TESTIMONIALS.map((t, i) => (
          <motion.article
            key={t.name}
            data-card
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
            className="snap-start shrink-0 w-[82%] xs:w-[70%] sm:w-[330px] bg-white border-2 border-ink rounded-[22px] overflow-hidden shadow-hard"
          >
            <div className="h-[160px] grid place-items-center border-b-2 border-ink relative" style={{ background: t.bg }}>
              <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_18%_22%,rgba(255,255,255,.5)_0_8px,transparent_9px),radial-gradient(circle_at_80%_72%,rgba(0,0,0,.06)_0_10px,transparent_11px)]" />
              <div className="relative w-full h-full flex items-center justify-center">
                {t.image ? (
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-white grid place-items-center font-bold text-xl text-ink">{t.initials}</div>
                )}
              </div>
            </div>
            <div className="p-6">
              <p className="text-[0.95rem] text-muted mb-4">“{t.quote}”</p>
              <div className="font-display font-bold">{t.name}</div>
              <div className="text-muted text-[0.9rem]">{t.role} · {t.company}</div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="wrap text-center mt-7">
        <a href="#stories" className="btn btn-yellow">All Stories</a>
      </div>
    </section>
  );
}
