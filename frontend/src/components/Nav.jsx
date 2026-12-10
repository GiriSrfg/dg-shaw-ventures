import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";

const LINKS = [
  { label: "Our Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#stories" },
  { label: "About Us", href: "#why" },
];

export default function Nav({ onBook }) {
  const [open, setOpen] = useState(false);

  // Lock scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-black/5">
      <nav className="wrap flex items-center justify-between h-[68px] sm:h-[74px]">
        <a href="#top" className="flex items-center gap-2 font-display font-extrabold text-[1.3rem] sm:text-[1.45rem] tracking-tight ml-1">
          <Logo size={30} />
          <span>D&amp;G&nbsp;Shaw&nbsp;Ventures</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="font-semibold text-[0.96rem] relative group">
              {l.label}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-ink transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onBook} className="btn btn-yellow !px-4 !py-2.5 text-sm sm:!px-6 sm:!py-3">
            Book<span className="hidden xs:inline sm:inline">&nbsp;Consultation</span>
          </button>
          <button
            className="md:hidden grid place-items-center w-10 h-10"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden overflow-hidden border-t border-black/5 bg-cream"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wrap py-4 flex flex-col gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 font-semibold text-lg border-b border-black/5 last:border-0"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
