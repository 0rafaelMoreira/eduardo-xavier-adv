import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useScrollProgress } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como Funciona', href: '#trajetoria' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function Header() {
  const progress = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#172a42] bg-[#05101e]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#inicio" className="flex min-w-0 shrink-0 items-center">
          <img
            src="images/logo-eduardo-xavier.png"
            alt={`${LAWYER_INFO.officeOrName} — Advocacia`}
            width={180}
            height={56}
            className="h-9 w-auto object-contain sm:h-11"
          />
        </a>

        {/* Navegação âncora central (estilo ricardoleal.digital) */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 transition-colors duration-200 hover:text-[#fcdd96]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Menu Mobile */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-gtm-event="whatsapp_header_click"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded bg-[#16A34A] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] sm:px-4 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-[#172a42] text-slate-200 transition-colors hover:border-[#fcdd96]/50 hover:text-[#fcdd96] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-[#172a42] bg-[#05101e] px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-[#0a192c] hover:text-[#fcdd96]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Barra de progresso */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#d4af5a] via-[#fcdd96] to-[#d4af5a] transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
