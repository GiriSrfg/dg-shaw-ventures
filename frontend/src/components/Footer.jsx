import { Linkedin, Instagram, Facebook, Twitter } from "lucide-react";

const COLS = [
  {
    h: "Explore",
    links: [
      ["Home", "#top"],
      ["About", "#why"],
      ["Services", "#services"],
      ["Projects", "#stories"],
      ["Contact", "#cta"],
    ],
  },
  {
    h: "Services",
    links: [
      ["Finance", "#services"],
      ["Real Estate", "#services"],
      ["Education", "#services"],
      ["Web Development", "#services"],
      ["Digital Marketing", "#services"],
    ],
  },
];

const Social = ({ children, label }) => (
  <a href="#" aria-label={label} className="w-10 h-10 border-2 border-ink rounded-full grid place-items-center hover:bg-brandyellow hover:-translate-y-0.5 transition">
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="bg-cream pt-16 pb-10 overflow-hidden">
      <div className="wrap">
        {/* Inline D&G wordmark */}
        <div className="text-center mb-12 select-none">
          <div className="font-display font-extrabold leading-[0.8] tracking-tight">
            <div className="text-[clamp(4.5rem,26vw,11rem)] inline-flex items-baseline justify-center gap-3">
              <span>D</span>
              <span className="text-orange">&amp;</span>
              <span>G</span>
            </div>
          </div>
          <div className="font-display font-extrabold tracking-[0.22em] text-[clamp(1rem,5vw,2rem)] mt-2">
            SHAW VENTURES
          </div>
        </div>

        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] pt-10 border-t-2 border-ink text-center sm:text-left">
          <div>
            <h4 className="font-display text-[0.82rem] tracking-[0.14em] uppercase text-muted mb-4">D&amp;G Shaw Ventures</h4>
            <p className="text-muted max-w-[30ch] text-[0.96rem] mx-auto sm:mx-0">
              Guiding growth, creating opportunities and building success — your trusted partner across every domain.
            </p>
            <div className="flex gap-2.5 mt-5 justify-center sm:justify-start">
              <Social label="LinkedIn"><Linkedin size={18} /></Social>
              <Social label="Twitter"><Twitter size={18} /></Social>
              <Social label="Instagram"><Instagram size={18} /></Social>
              <Social label="Facebook"><Facebook size={18} /></Social>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.h}>
              <h4 className="font-display text-[0.82rem] tracking-[0.14em] uppercase text-muted mb-4">{col.h}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="font-semibold hover:text-orange transition">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-[0.82rem] tracking-[0.14em] uppercase text-muted mb-4">Contact</h4>
            <ul className="flex flex-col gap-2.5">
              <li><a href="mailto:info@dgshawventures.com" className="font-semibold hover:text-orange transition">info@dgshawventures.com</a></li>
              <li><a href="tel:+919738774023" className="font-semibold hover:text-orange transition">+91 97387 74023</a></li>
              <li className="text-muted text-sm">Secondary: <a href="tel:+917975021897" className="hover:text-orange transition">+91 79750 21897</a></li>
              <li className="text-muted">Chennai, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-between gap-3 text-[0.85rem] text-muted text-center sm:text-left">
          <span>© {new Date().getFullYear()} D&amp;G Shaw Ventures. All rights reserved.</span>
          <span>Terms &amp; Conditions · Privacy</span>
        </div>
      </div>
    </footer>
  );
}
