const WHATSAPP_URL = "https://wa.me/919738774023";

export default function WhatsAppChat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 shadow-[0_18px_30px_-15px_rgba(37,211,102,0.8)] transition-all duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#25D366]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M20.52 3.48C18.12 1.08 14.78 0 11.33 0 5.1 0 .48 4.62.48 10.13c0 1.78.48 3.53 1.4 5.08L0 24l8.1-2.12c1.42.78 3.02 1.2 4.63 1.2 6.23 0 10.84-4.62 10.84-10.13 0-3.45-1.2-6.79-3.45-9.03Zm-8.5 16.85c-1.32 0-2.6-.35-3.75-1.01l-.27-.16-4.81 1.26 1.29-4.69-.18-.3A8.47 8.47 0 0 1 2.1 10.13c0-4.68 3.83-8.49 8.55-8.49 2.28 0 4.43.89 6.05 2.51 1.62 1.62 2.51 3.75 2.51 6.05 0 4.72-3.81 8.55-8.55 8.55Zm4.85-6.02c-.26-.13-1.55-.77-1.79-.86-.24-.09-.42-.13-.6.13-.18.26-.69.86-.84 1.04-.15.17-.3.2-.56.07-.26-.13-1.1-.4-2.09-1.29-.77-.69-1.28-1.54-1.43-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.05-.32-.02-.45-.07-.13-.6-1.44-.82-1.97-.22-.52-.45-.45-.6-.46-.15-.01-.32-.01-.49-.01-.17 0-.45.06-.69.32-.24.26-.91.89-.91 2.17 0 1.27.93 2.5 1.06 2.67.13.17 1.83 2.8 4.45 3.91.62.27 1.1.43 1.48.55.62.2 1.18.17 1.62.1.5-.08 1.55-.63 1.77-1.24.22-.62.22-1.15.15-1.26-.08-.1-.27-.16-.57-.28Z" fill="currentColor" />
        </svg>
      </span>

      <div className="hidden min-w-[170px] flex-col gap-0.5 text-left text-sm text-white sm:flex group-hover:opacity-100 opacity-0 transition-opacity duration-200">
        <span className="font-semibold">Need Assistance?</span>
        <span className="text-[0.95rem]">Chat on WhatsApp</span>
      </div>

      <div className="flex flex-col gap-0.5 text-left text-sm text-white sm:hidden">
        <span className="font-semibold">Need Assistance?</span>
        <span className="text-[0.95rem]">Chat on WhatsApp</span>
      </div>
    </a>
  );
}
