import { WHATSAPP_URL } from "@/lib/seo";

/**
 * Floating WhatsApp button, desktop only (mobile has MobileCtaBar).
 * Fixed bottom-right, z-40 so it sits below the navbar/drawer (z-50).
 * Icon pill that expands its label on hover/focus; entrance is a CSS
 * animation (collapsed under prefers-reduced-motion in globals.css).
 */
export function WhatsAppFloat() {
  const href = `${WHATSAPP_URL}?text=${encodeURIComponent(
    "Hi Digiroots, I want to grow my business online.",
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Digiroots on WhatsApp"
      className="whatsapp-float group fixed bottom-6 right-6 z-40 hidden lg:inline-flex items-center gap-0 rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(8,51,13,0.35)] transition-shadow duration-300 hover:shadow-[0_14px_38px_rgba(8,51,13,0.45)]"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2m0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23m4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28" />
        </svg>
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-bold uppercase tracking-[-0.3px] opacity-0 transition-all duration-300 ease-out group-hover:max-w-[190px] group-hover:pr-5 group-hover:opacity-100 group-focus-visible:max-w-[190px] group-focus-visible:pr-5 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}
