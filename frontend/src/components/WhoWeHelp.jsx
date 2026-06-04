import Reveal from "./Reveal.jsx";

const Tick = () => (
  <span className="grid place-items-center w-6 h-6 shrink-0 rounded-full bg-brandyellow border-2 border-ink text-xs">✓</span>
);

const CARDS = [
  {
    title: "For Businesses",
    lead: "From the books to the brand — we help companies grow stronger, smarter and faster.",
    items: ["Financial & Investment Advisory", "Website Development", "Digital Marketing"],
    cta: "Work with us →",
    rotate: "-1.6deg",
    icon: (
      <svg viewBox="0 0 84 84" fill="none" className="w-20 h-20">
        <rect x="6" y="22" width="72" height="50" rx="9" fill="#BFA9F2" stroke="#1B1A1C" strokeWidth="2.6" />
        <rect x="28" y="10" width="28" height="14" rx="5" fill="#F6C445" stroke="#1B1A1C" strokeWidth="2.6" />
        <path d="M20 46h18M20 58h30" stroke="#1B1A1C" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="52" r="9" fill="#FF8C5A" stroke="#1B1A1C" strokeWidth="2.6" />
      </svg>
    ),
  },
  {
    title: "For Individuals",
    lead: "Whether you're investing, studying or planning ahead — we guide every personal decision.",
    items: ["Real Estate Guidance", "Educational Counseling", "Investment Advice"],
    cta: "Talk to an advisor →",
    rotate: "1.6deg",
    icon: (
      <svg viewBox="0 0 84 84" fill="none" className="w-20 h-20">
        <circle cx="42" cy="28" r="15" fill="#F6C445" stroke="#1B1A1C" strokeWidth="2.6" />
        <path d="M14 74c0-16 12-26 28-26s28 10 28 26" fill="#BFA9F2" stroke="#1B1A1C" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M58 14l6 6M64 8c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" fill="#FF8C5A" stroke="#1B1A1C" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function WhoWeHelp({ onBook }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="wrap">
        <Reveal className="grid lg:grid-cols-[1.1fr_.9fr] gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
          <h2 className="text-[clamp(1.9rem,6vw,3.5rem)] max-w-[16ch]">
            WE'VE GUIDED SUCCESS BEFORE. WE KNOW GREAT <span className="text-orange">OPPORTUNITIES</span>.
          </h2>
          <p className="text-muted text-[1.02rem] max-w-[42ch]">
            We're not a one-size-fits-all firm. Across finance, property, education and technology, we've helped
            clients spot the right moves — and act on them with confidence.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {CARDS.map((c, i) => {
            const handleOpen = () => {
              // open booking modal if handler provided
              if (typeof onBook === "function") onBook();
              // scroll to CTA section if present
              const el = document.getElementById("cta");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              else window.location.hash = "#cta";
            };

            return (
              <Reveal
                key={c.title}
                delay={i * 0.08}
                className="bg-white border-2 border-ink rounded-[26px] p-8 sm:p-9 shadow-hard md:[transform:rotate(var(--r))] cursor-pointer"
                style={{ "--r": c.rotate }}
                onClick={handleOpen}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpen();
                  }
                }}
              >
                <div className="mb-5">{c.icon}</div>
                <h3 className="text-2xl mb-2">{c.title}</h3>
                <p className="text-muted mb-5 text-[0.98rem]">{c.lead}</p>
                <ul className="flex flex-col gap-3 mb-6">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 font-semibold">
                      <Tick /> {it}
                    </li>
                  ))}
                </ul>
                <span className="font-display font-bold inline-flex items-center gap-2">{c.cta}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
