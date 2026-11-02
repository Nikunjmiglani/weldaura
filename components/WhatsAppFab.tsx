import { SITE } from "@/lib/data";

export default function WhatsAppFab() {
  return (
    <a
      href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi Weldaura, I'd like to talk about a metal fabrication project.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="on-dark fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-3 bg-ink px-5 text-arc shadow-[0_18px_40px_-14px_rgba(14,18,22,0.6)] transition-colors hover:bg-ink-3"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8L4 20z" />
        <path d="M9.2 9.4c.2 2.2 2.4 4.4 4.6 4.6l1.1-1.1-1.9-1-.8.6c-.9-.4-1.6-1.1-2-2l.6-.8-1-1.9-.6.6z" />
      </svg>
      <span className="hidden font-semibold sm:inline">Chat on WhatsApp</span>
      <span className="sr-only sm:hidden">Chat on WhatsApp</span>
      <span aria-hidden="true" className="temper-bg absolute inset-x-0 bottom-0 h-[3px]" />
    </a>
  );
}
