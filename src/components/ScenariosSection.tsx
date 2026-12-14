import {
  AlertTriangle,
  ArrowRight,
  FileText,
  Gavel,
  LockKeyhole,
  MegaphoneOff,
  MessageSquareOff,
  ShieldCheck,
} from 'lucide-react';
import {
  ACCOUNT_SCENARIOS,
  LEGAL_PILLARS,
  WHATSAPP_URL,
  buildWhatsAppUrl,
} from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

const SCENARIO_ICONS = {
  suspensa: LockKeyhole,
  hackeada: AlertTriangle,
  whatsapp: MessageSquareOff,
  anuncios: MegaphoneOff,
} as const;

const PILLAR_ICONS = {
  liminar: Gavel,
  'cdc-marco-civil': ShieldCheck,
  reparacao: FileText,
} as const;

export function ScenariosSection() {
  const servicesReveal = useReveal<HTMLDivElement>(0.12);
  const pillarsReveal = useReveal<HTMLDivElement>(0.12);

  return (
    <>
      {/* SEÇÃO: Nossas Soluções / Cenários (Fundo Branco, cards interativos estilo ricardoleal.digital) */}
      <section
        id="servicos"
        aria-labelledby="servicos-heading"
        className="bg-[#FFFFFF] py-16 text-[#05101e] sm:py-20"
      >
        <div ref={servicesReveal.ref} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal-base mx-auto max-w-2xl text-center ${
              servicesReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c5c18]">
              Nossas Áreas de Atuação
            </p>
            <h2
              id="servicos-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
            >
              Qual é a situação da sua conta?
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Selecione o cenário abaixo para iniciar a triagem já direcionada pelo WhatsApp.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                  className={`reveal-base group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#05101e]/40 hover:bg-white hover:shadow-xl ${
                    servicesReveal.isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#05101e] text-[#fcdd96] transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#05101e]">
                      {scenario.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {scenario.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c5c18]">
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

          <div className="mt-10 flex justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-gtm-event="whatsapp_scenarios_click"
              className="btn-cta-sheen inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded bg-[#16A34A] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-lg"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Falar com advogado pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO: Fundamentos Jurídicos (Fundo Escuro #05101e, estilo "Afinal, quais são..." do ricardoleal.digital) */}
      <section
        aria-labelledby="pillars-heading"
        className="bg-[#05101e] py-16 text-white sm:py-20"
      >
        <div ref={pillarsReveal.ref} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal-base mx-auto max-w-2xl text-center ${
              pillarsReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fcdd96]">
              Fundamentação Legal
            </p>
            <h2
              id="pillars-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Por que buscar apoio jurídico especializado?
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {LEGAL_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id];
              return (
                <article
                  key={pillar.id}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className={`reveal-base group rounded-xl border border-[#172a42] bg-[#0a192c] p-7 transition-all duration-300 hover:border-[#fcdd96]/60 ${
                    pillarsReveal.isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#fcdd96] text-[#05101e] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
