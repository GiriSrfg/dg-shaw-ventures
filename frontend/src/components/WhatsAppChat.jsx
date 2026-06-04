import { useEffect, useRef, useState } from "react";

const WHATSAPP_URL = "https://wa.me/919738774023";

export default function WhatsAppChat() {
  const [visible, setVisible] = useState(true);
  const [showLabel, setShowLabel] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current + 6) {
        setVisible(true);
      } else if (currentY < lastScrollY.current - 6) {
        setVisible(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      onMouseEnter={() => setShowLabel(true)}
      onMouseLeave={() => setShowLabel(false)}
      onFocus={() => setShowLabel(true)}
      onBlur={() => setShowLabel(false)}
      onTouchStart={() => setShowLabel(true)}
      onTouchEnd={() => setShowLabel(false)}
      className={`group fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center overflow-visible rounded-full bg-ink text-cream shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)] transition-all duration-300 sm:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brandyellow text-ink shadow-sm">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M20.52 3.48C18.12 1.08 14.78 0 11.33 0 5.1 0 .48 4.62.48 10.13c0 1.78.48 3.53 1.4 5.08L0 24l8.1-2.12c1.42.78 3.02 1.2 4.63 1.2 6.23 0 10.84-4.62 10.84-10.13 0-3.45-1.2-6.79-3.45-9.03Zm-8.5 16.85c-1.32 0-2.6-.35-3.75-1.01l-.27-.16-4.81 1.26 1.29-4.69-.18-.3A8.47 8.47 0 0 1 2.1 10.13c0-4.68 3.83-8.49 8.55-8.49 2.28 0 4.43.89 6.05 2.51 1.62 1.62 2.51 3.75 2.51 6.05 0 4.72-3.81 8.55-8.55 8.55Zm4.85-6.02c-.26-.13-1.55-.77-1.79-.86-.24-.09-.42-.13-.6.13-.18.26-.69.86-.84 1.04-.15.17-.3.2-.56.07-.26-.13-1.1-.4-2.09-1.29-.77-.69-1.28-1.54-1.43-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.05-.32-.02-.45-.07-.13-.6-1.44-.82-1.97-.22-.52-.45-.45-.6-.46-.15-.01-.32-.01-.49-.01-.17 0-.45.06-.69.32-.24.26-.91.89-.91 2.17 0 1.27.93 2.5 1.06 2.67.13.17 1.83 2.8 4.45 3.91.62.27 1.1.43 1.48.55.62.2 1.18.17 1.62.1.5-.08 1.55-.63 1.77-1.24.22-.62.22-1.15.15-1.26-.08-.1-.27-.16-.57-.28Z" fill="currentColor" />
        </svg>
      </span>

      <span
        className={`pointer-events-none absolute right-full top-1/2 hidden min-w-[155px] -translate-y-1/2 rounded-full bg-ink px-3 py-2 text-left text-[0.82rem] text-cream shadow-lg transition-all duration-200 ${
          showLabel ? "flex opacity-100" : "opacity-0"
        }`}
      >
        <strong className="block text-[0.82rem] font-semibold">Need Assistance?</strong>
        <span className="block text-[0.75rem] opacity-90">Chat on WhatsApp</span>
      </span>
    </a>
  );
}
