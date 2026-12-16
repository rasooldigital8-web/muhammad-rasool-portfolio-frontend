import { normalizeWhatsAppUrl } from '../utils/normalizeWhatsAppUrl.js';

export default function WhatsAppButton({ whatsappUrl }) {
  return (
    <a
      className="whatsapp-float"
      href={normalizeWhatsAppUrl(whatsappUrl)}
      target="_blank"
      rel="noreferrer"
      aria-label="Message me on WhatsApp"
      title="Message me on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20.4 11.6a8.4 8.4 0 0 1-12.4 7.3L3 20l1.2-4.8a8.4 8.4 0 1 1 16.2-3.6Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
        <path
          d="M8.2 7.7c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.4-.7-.2-1.7-.6-2.8-1.5-1.4-1.2-2.3-2.6-2.6-3.4-.3-.8-.1-1.8.1-2.3Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
