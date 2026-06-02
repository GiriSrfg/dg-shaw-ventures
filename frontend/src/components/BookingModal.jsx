import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import { SERVICE_OPTIONS } from "../data/content.js";
import { Sparkle } from "./Decor.jsx";

const API = import.meta.env.VITE_API_URL || "";
const SLOTS = ["Weekday morning", "Weekday afternoon", "Evening"];

const empty = { name: "", email: "", phone: "", message: "", trap: "" };

export default function BookingModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [time, setTime] = useState("");
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ loading: false, error: "" });

  // Reset shortly after closing
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => {
      setStep(1);
      setServices([]);
      setTime("");
      setForm(empty);
      setStatus({ loading: false, error: "" });
    }, 300);
    return () => clearTimeout(t);
  }, [open]);

  // Lock background scroll + ESC to close
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const toggleService = (val) =>
    setServices((s) => (s.includes(val) ? s.filter((x) => x !== val) : [...s, val]));

  const next = () => {
    if (step === 1 && services.length === 0) return setStatus({ ...status, error: "Pick at least one area." });
    if (step === 2) {
      const ok = form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
      if (!ok) return setStatus({ ...status, error: "Add your name and a valid email." });
    }
    setStatus({ loading: false, error: "" });
    setStep((s) => s + 1);
  };
  const back = () => {
    setStatus({ loading: false, error: "" });
    setStep((s) => s - 1);
  };

  const submit = async () => {
    setStatus({ loading: true, error: "" });
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          services,
          time,
          company_website: form.trap, // honeypot
        }),
      });

      // If response is not OK, try to extract a useful message (JSON or text)
      if (!res.ok) {
        let errMsg = `Request failed (${res.status})`;
        try {
          const json = await res.json();
          if (json && json.error) errMsg = json.error;
          else errMsg = JSON.stringify(json);
        } catch (e) {
          try {
            const txt = await res.text();
            if (txt) errMsg = txt;
          } catch (ee) {
            /* ignore */
          }
        }
        throw new Error(errMsg || "Could not send right now. Please try again.");
      }

      // Try to read JSON body if present
      let data = null;
      try {
        data = await res.json();
      } catch (e) {
        data = null;
      }

      if (data && data.ok === false) throw new Error(data.error || "Could not send right now. Please try again.");

      setStatus({ loading: false, error: "" });
      setStep(4);
    } catch (e) {
      console.error("Booking submit error:", e);
      const msg = e && e.message ? e.message : "Could not send. Try again.";
      setStatus({ loading: false, error: msg });
    }
  };

  const Progress = () => (
    <div className="flex gap-2 mb-6">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex-1 h-[7px] rounded-full bg-[#e6ddcc] border-[1.5px] border-ink overflow-hidden">
          <div className="h-full bg-brandyellow transition-[width] duration-500 ease-out" style={{ width: step >= n ? "100%" : "0%" }} />
        </div>
      ))}
    </div>
  );

  const inputCls =
    "w-full border-2 border-ink rounded-2xl px-4 py-3 bg-white focus:outline-none focus:shadow-[4px_4px_0_#F6C445] transition-shadow";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-ink/55 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            className="relative w-full sm:max-w-[580px] max-h-[94vh] overflow-y-auto no-scrollbar bg-cream2 border-2 border-ink rounded-t-[28px] sm:rounded-[28px] sm:shadow-hard p-7 sm:p-10"
          >
            <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 w-11 h-11 rounded-full border-2 border-ink bg-white grid place-items-center hover:bg-orange hover:rotate-90 transition">
              <X size={18} />
            </button>
            <div className="pointer-events-none absolute -bottom-2 -right-1 opacity-50 hidden sm:block">
              <Sparkle size={88} fill="#BFA9F2" />
            </div>

            {step < 4 && <Progress />}

            <AnimatePresence mode="wait">
              {/* STEP 1 */}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <div className="mb-5">
                    <div className="font-display font-bold text-[0.78rem] tracking-[0.16em] uppercase text-orange mb-2">Step 1 of 3</div>
                    <h3 className="text-3xl">What can we help with?</h3>
                    <p className="text-muted mt-2 text-[0.95rem]">Pick the areas you'd like to talk through.</p>
                  </div>
                  <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                    {SERVICE_OPTIONS.map((o) => {
                      const sel = services.includes(o.val);
                      return (
                        <button
                          key={o.val}
                          onClick={() => toggleService(o.val)}
                          className={`flex items-center gap-2.5 border-2 border-ink rounded-2xl px-4 py-3.5 text-left font-semibold text-[0.95rem] transition active:scale-[.98] ${
                            sel ? "bg-brandyellow shadow-hardsm" : "bg-white hover:-translate-y-0.5"
                          }`}
                        >
                          <span className="text-xl">{o.e}</span> {o.val}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <div className="mb-5">
                    <div className="font-display font-bold text-[0.78rem] tracking-[0.16em] uppercase text-orange mb-2">Step 2 of 3</div>
                    <h3 className="text-3xl">Tell us about you</h3>
                    <p className="text-muted mt-2 text-[0.95rem]">So we know who we're speaking with.</p>
                  </div>
                  <label className="block mb-4">
                    <span className="block font-semibold text-[0.86rem] mb-1.5">Full name</span>
                    <input type="text" placeholder="Jane Sharma" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
                  </label>
                  <label className="block mb-4">
                    <span className="block font-semibold text-[0.86rem] mb-1.5">Email</span>
                    <input type="email" placeholder="jane@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
                  </label>
                  <label className="block mb-4">
                    <span className="block font-semibold text-[0.86rem] mb-1.5">Phone (optional)</span>
                    <input type="tel" placeholder="+91 ..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} />
                  </label>
                  {/* honeypot (hidden from humans) */}
                  <input tabIndex={-1} autoComplete="off" value={form.trap} onChange={(e) => setForm({ ...form, trap: e.target.value })} className="hidden" aria-hidden />
                </motion.div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <div className="mb-5">
                    <div className="font-display font-bold text-[0.78rem] tracking-[0.16em] uppercase text-orange mb-2">Step 3 of 3</div>
                    <h3 className="text-3xl">A few details</h3>
                    <p className="text-muted mt-2 text-[0.95rem]">When suits you, and anything we should know.</p>
                  </div>
                  <span className="block font-semibold text-[0.86rem] mb-2">Preferred time</span>
                  <div className="grid grid-cols-3 gap-2.5 mb-4">
                    {SLOTS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setTime(s)}
                        className={`border-2 border-ink rounded-xl py-3 px-2 text-center font-semibold text-[0.82rem] transition active:scale-[.98] ${
                          time === s ? "bg-purple shadow-hardsm" : "bg-white hover:-translate-y-0.5"
                        }`}
                      >
                        {s.replace("Weekday ", "Wkday ")}
                      </button>
                    ))}
                  </div>
                  <label className="block">
                    <span className="block font-semibold text-[0.86rem] mb-1.5">What would you like to achieve?</span>
                    <textarea
                      rows={3}
                      placeholder="e.g. I need a valuation for a property I'm considering..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border-2 border-ink rounded-2xl px-4 py-3 bg-white resize-y focus:outline-none focus:shadow-[4px_4px_0_#F6C445] transition-shadow"
                    />
                  </label>
                </motion.div>
              )}

              {/* SUCCESS */}
              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-3">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 12, stiffness: 200 }} className="w-[92px] h-[92px] rounded-full bg-brandyellow border-2 border-ink grid place-items-center mx-auto mb-6 shadow-hardsm">
                    <Check size={46} strokeWidth={3} />
                  </motion.div>
                  <h3 className="text-3xl mb-2.5">You're booked in!</h3>
                  <p className="text-muted max-w-[36ch] mx-auto mb-6">Thanks — we'll reach out within one business day to confirm your slot.</p>
                  <div className="bg-white border-2 border-ink rounded-2xl p-5 text-left mb-6 text-[0.9rem] leading-7">
                    <div><b className="font-display">Name:</b> {form.name}</div>
                    <div><b className="font-display">Email:</b> {form.email}</div>
                    <div><b className="font-display">Interested in:</b> {services.join(", ") || "—"}</div>
                    <div><b className="font-display">Preferred time:</b> {time || "Flexible"}</div>
                    {form.message && <div><b className="font-display">Notes:</b> {form.message}</div>}
                  </div>
                  <button onClick={onClose} className="btn btn-yellow w-full sm:w-auto">Done</button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* error + actions */}
            {step < 4 && (
              <>
                {status.error && <p className="text-orange font-semibold text-[0.85rem] mt-4">{status.error}</p>}
                <div className="flex gap-3 mt-7">
                  {step > 1 ? (
                    <button onClick={back} className="btn btn-ghost">← Back</button>
                  ) : (
                    <span className="flex-1" />
                  )}
                  <span className="flex-1" />
                  {step < 3 ? (
                    <button onClick={next} className="btn btn-yellow">Continue →</button>
                  ) : (
                    <button onClick={submit} disabled={status.loading} className="btn btn-orange disabled:opacity-60">
                      {status.loading ? "Sending..." : "Request Consultation →"}
                    </button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
