import {
  LAWYER_INFO,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_SHORT,
  WHATSAPP_URL,
} from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FooterCta() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);
  const isEmailPlaceholder = LAWYER_INFO.email.includes('[');

  return (
    <footer id="footer-cta-section" className="bg-[#05101e] text-white">
      <div className="border-b border-[#172a42] py-20 sm:py-24">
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
              className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-3 rounded bg-[#16A34A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-black/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl active:translate-y-0 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Falar agora pelo WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#172a42] pb-8 text-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src="images/logo-eduardo-xavier.png"
              alt={`${LAWYER_INFO.officeOrName} — Advocacia`}
              width={160}
              height={50}
              className="h-11 w-auto shrink-0 object-contain"
              loading="lazy"
            />
          </div>
          <p className="text-slate-300">
            Contato: WhatsApp{' '}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-gtm-event="whatsapp_footer_text_click"
              className="font-medium text-white underline decoration-[#fcdd96]/60 underline-offset-4 hover:text-[#fcdd96]"
            >
              {WHATSAPP_NUMBER_SHORT}
            </a>{' '}
            | E-mail:{' '}
            {isEmailPlaceholder ? (
              <span className="font-medium text-slate-300">{LAWYER_INFO.email}</span>
            ) : (
              <a
                href={`mailto:${LAWYER_INFO.email}`}
                className="font-medium text-white underline decoration-[#fcdd96]/60 underline-offset-4 hover:text-[#fcdd96]"
              >
                {LAWYER_INFO.email}
              </a>
            )}
          </p>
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
            © 2026 {LAWYER_INFO.copyrightName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
