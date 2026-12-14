import { useEffect, useState } from 'react';
import { WHATSAPP_URL } from '../constants/legalData';
import { useScrollY } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const scrollY = useScrollY();
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('footer-cta-section');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.08 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const isVisible = scrollY > 420 && !footerVisible;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com advogado pelo WhatsApp"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      data-gtm-event="whatsapp_floating_click"
      className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#16A34A] text-white shadow-xl shadow-black/30 ring-2 ring-white/85 transition-all duration-300 hover:scale-110 hover:bg-[#15803D] active:scale-95 ${
        isVisible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      }`}
    >
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
