'use client';

import { site, whatsappHref } from '@/lib/site';
import { Fa } from './Fa';
import { useAnchoredMenu } from './useAnchoredMenu';

const cityName = (city: string) => (city === 'Bangalore' ? 'Bengaluru' : city);

/**
 * Floating WhatsApp icon on every page (bottom-left, clear of the back-to-top button on the right; above the
 * mobile bottom bar on phones and tablets). A tap opens a choice of office, each chat starting with a message
 * naming that city. Without JavaScript the icon opens the Bengaluru chat directly.
 */
export function WhatsAppFab() {
  const { anchorRef, menuRef, open, pos, toggle, close } = useAnchoredMenu((r) => ({
    bottom: window.innerHeight - r.top + 10,
    left: r.left,
  }));
  return (
    <>
      <a
        ref={anchorRef}
        href={whatsappHref('Hi S K Stones India, I have an enquiry.')}
        className="sk-wa-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="sk-wa-menu"
        onClick={toggle}
      >
        <Fa name="whatsapp" />
      </a>
      {open ? (
        <div
          ref={menuRef}
          id="sk-wa-menu"
          className="sk-call-menu sk-wa-menu"
          role="group"
          aria-label="WhatsApp an office"
          style={pos}
        >
          {site.offices.map((o) => (
            <a
              key={o.city}
              href={whatsappHref(`Hi S K Stones India (${cityName(o.city)}), I have an enquiry.`, o.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp"
              onClick={close}
            >
              <Fa name="whatsapp" />
              <span>
                <strong>{cityName(o.city)}</strong>
                {o.phone.display}
              </span>
            </a>
          ))}
        </div>
      ) : null}
    </>
  );
}
