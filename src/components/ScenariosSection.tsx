import {
  AlertTriangle,
  ArrowRight,
  LockKeyhole,
  MegaphoneOff,
  MessageSquareOff,
} from 'lucide-react';
import { ACCOUNT_SCENARIOS, WHATSAPP_URL, buildWhatsAppUrl } from '../constants/legalData';
import { useElementParallax, useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

const SCENARIO_ICONS = {
  suspensa: LockKeyhole,
  hackeada: AlertTriangle,
  whatsapp: MessageSquareOff,
  anuncios: MegaphoneOff,
} as const;

export function ScenariosSection() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>(0.12);
  const { ref: asideRef, offset: asideParallax } = useElementParallax<HTMLElement>(16);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="scenarios-heading"
      className="mt-14 overflow-hidden bg-[#05101e] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-base max-w-xl ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <h2
            id="scenarios-heading"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl"
          >
            Qual é a situação da sua conta?
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Selecione o cenário abaixo para iniciar a triagem já direcionada no WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {ACCOUNT_SCENARIOS.map((scenario, idx) => {
              const Icon = SCENARIO_ICONS[scenario.id];
              return (
                <a
                  key={scenario.id}
                  href={buildWhatsAppUrl(scenario.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-gtm-event={`whatsapp_scenario_${scenario.id}`}
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  className={`reveal-base group flex cursor-pointer flex-col justify-between rounded-lg border border-[#172a42] bg-[#0a192c] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#fcdd96]/80 hover:shadow-xl hover:shadow-black/40 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  }`}
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-[#fcdd96] text-[#05101e] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-white">
                      {scenario.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {scenario.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#fcdd96]">
                    <span>Relatar este caso</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              );
            })}
          </div>

          <aside
            ref={asideRef}
            style={{
              transform: `translate3d(0, ${asideParallax}px, 0)`,
            }}
            className="flex flex-col justify-between rounded-lg border border-[#fcdd96]/50 bg-gradient-to-b from-[#fde8b8] via-[#fcdd96] to-[#d4af5a] p-6 text-[#05101e] shadow-xl will-change-transform lg:col-span-4"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#05101e]/80">
                Atendimento Nacional
              </p>
              <p className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#05101e]">
                100% Online e Eletrônico
              </p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#05101e]/90">
                Triagem e acompanhamento direto pelo WhatsApp para todo o Brasil, sem deslocamento
                ao escritório.
              </p>
            </div>

            <div className="mt-6 border-t border-[#05101e]/20 pt-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-gtm-event="whatsapp_scenarios_click"
                className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded bg-[#05101e] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a192c]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>Outro cenário • Falar agora</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
