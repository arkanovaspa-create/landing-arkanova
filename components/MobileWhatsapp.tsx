"use client";

import { trackEvent } from "@/lib/analytics";

type MobileWhatsappProps = {
  whatsappUrl: string;
  isNearForm: boolean;
};

export function MobileWhatsapp({ whatsappUrl, isNearForm }: MobileWhatsappProps) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      tabIndex={isNearForm ? -1 : undefined}
      aria-hidden={isNearForm}
      onClick={() => trackEvent("whatsapp_click", { location: "floating" })}
      className={`fixed bottom-4 right-4 z-40 grid min-h-14 min-w-14 place-items-center rounded-full border border-gold/40 bg-emerald-700 text-white shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition duration-200 hover:bg-emerald-800 ${
        isNearForm ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <svg className="h-6 w-6" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.7 9.7 0 0 0-8.5 14.4L2 22l5.8-1.5A9.8 9.8 0 1 0 12 2Zm0 17.8c-1.4 0-2.8-.4-4-1.1l-.3-.2-3.4.9.9-3.3-.2-.3a8 8 0 1 1 7 4Zm4.4-6-1.6-.8c-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.8-.7-1.2-1.5-1.4-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4 0-.6.3-.2.2-.8.8-.8 1.9s.8 2.1.9 2.3c.1.2 1.6 2.5 3.9 3.5.5.2.9.4 1.2.5.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.2Z" /></svg>
    </a>
  );
}
