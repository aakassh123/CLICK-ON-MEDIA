import React from 'react';

const WHATSAPP_URL =
  'https://wa.me/918303534063?text=Hi%20Medion%20Digital%20Media,%20I%20would%20like%20to%20discuss%20a%20digital%20project.';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Medion Digital Media Pvt. Ltd."
      title="Chat on WhatsApp"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.5)] border border-white/25 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] group cursor-pointer"
    >
      <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/15">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-30" />
        <svg viewBox="0 0 32 32" className="w-4 h-4 fill-white relative z-10" aria-hidden="true">
          <path d="M16.01 3C8.84 3 3.01 8.83 3.01 16c0 2.3.6 4.55 1.74 6.53L3 29l6.65-1.74A12.94 12.94 0 0 0 16.01 29C23.17 29 29 23.17 29 16S23.17 3 16.01 3zm7.58 18.23c-.32.9-1.87 1.72-2.58 1.83-.66.1-1.5.14-2.42-.15-.56-.18-1.28-.42-2.2-.82-3.87-1.67-6.39-5.57-6.58-5.83-.19-.26-1.57-2.09-1.57-3.99s.99-2.83 1.34-3.22c.35-.39.77-.49 1.03-.49.26 0 .51 0 .74.01.24.01.55-.09.86.66.32.77 1.09 2.66 1.18 2.86.1.19.16.42.03.68-.13.26-.19.42-.38.64-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.39.99 1.63 2.13 2.64 1.46 1.3 2.7 1.71 3.08 1.9.39.19.61.16.84-.1.23-.26.97-1.13 1.23-1.52.26-.39.51-.32.86-.19.35.13 2.25 1.06 2.64 1.25.39.19.64.29.74.45.09.16.09.94-.23 1.84z" />
        </svg>
      </span>
      <span className="text-xs font-heading font-extrabold tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
