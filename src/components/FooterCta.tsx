import { Mail, MapPin, Phone } from 'lucide-react';
import {
  LAWYER_INFO,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_RAW,
  WHATSAPP_NUMBER_SHORT,
  WHATSAPP_URL,
} from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

const FOOTER_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como Funciona', href: '#trajetoria' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function FooterCta() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <footer id="footer-cta-section" className="bg-[#05101e] text-white">
      <div className="border-b border-[#172a42] py-16 sm:py-20">
        <div
          ref={ref}
          className={`reveal-base mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Precisa de orientação jurídica sobre sua conta?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Envie os detalhes do ocorrido pelo WhatsApp para avaliarmos as medidas cabíveis ao seu
            caso.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-gtm-event="whatsapp_footer_click"
              className="btn-cta-sheen inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-3 rounded bg-[#16A34A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-black/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl active:translate-y-0 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Falar agora pelo WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
          </div>
        </div>
      </div>

      {/* Rodapé Institucional (estilo ricardoleal.digital) */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-[#172a42] pb-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <img
              src="images/logo-eduardo-xavier.png"
              alt={`${LAWYER_INFO.officeOrName} — Advocacia`}
              width={160}
              height={50}
              className="h-11 w-auto object-contain"
              loading="lazy"
            />
          </div>

          <nav aria-label="Links do rodapé" className="md:col-span-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#fcdd96]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 text-sm text-slate-300 md:col-span-4 md:items-end">
            <a
              href={`tel:+${WHATSAPP_NUMBER_RAW}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#fcdd96]"
            >
              <Phone className="h-4 w-4 text-[#fcdd96]" aria-hidden="true" />
              <span>{WHATSAPP_NUMBER_SHORT}</span>
            </a>
            <a
              href={`mailto:${LAWYER_INFO.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#fcdd96]"
            >
              <Mail className="h-4 w-4 text-[#fcdd96]" aria-hidden="true" />
              <span>{LAWYER_INFO.email}</span>
            </a>
            <a
              href={LAWYER_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#fcdd96]"
            >
              <MapPin className="h-4 w-4 text-[#fcdd96]" aria-hidden="true" />
              <span>Ver localização no Google Maps</span>
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="font-semibold text-slate-300">Aviso Legal:</strong> Conteúdo de
            caráter meramente informativo, elaborado em conformidade com o Provimento nº 205/2021 do
            Conselho Federal da OAB. A análise jurídica e o cabimento de medidas judiciais dependem
            das provas de cada caso concreto, não possuindo este escritório qualquer vínculo com a
            Meta Platforms, Inc. Instagram, Facebook e WhatsApp são marcas registradas de seus
            respectivos titulares.
          </p>
          <p className="text-slate-400">
            © 2026 Todos os direitos reservados a {LAWYER_INFO.copyrightName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
