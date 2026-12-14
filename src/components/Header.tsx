import { LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useScrollProgress } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Header() {
  const progress = useScrollProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-[#172a42] bg-[#05101e]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center">
          <img
            src="images/logo-eduardo-xavier.png"
            alt={`${LAWYER_INFO.officeOrName} — Advocacia`}
            width={180}
            height={56}
            className="h-9 w-auto shrink-0 object-contain sm:h-11"
          />
        </div>

        <div className="flex shrink-0 items-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-gtm-event="whatsapp_header_click"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded bg-[#16A34A] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] active:translate-y-0 sm:px-4 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Barra de progresso de leitura em dourado #fcdd96 */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#d4af5a] via-[#fcdd96] to-[#d4af5a] transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
