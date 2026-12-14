import { Check, FileText, Gavel, ShieldCheck } from 'lucide-react';
import {
  HERO_SCOPES,
  LAWYER_INFO,
  LEGAL_PILLARS,
  WHATSAPP_URL,
} from '../constants/legalData';
import { useReveal, useScrollY } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

const PILLAR_ICONS = {
  liminar: Gavel,
  'cdc-marco-civil': ShieldCheck,
  reparacao: FileText,
} as const;

export function HeroSection() {
  const scrollY = useScrollY();
  const pillarsReveal = useReveal<HTMLDivElement>(0.12);

  const clampedScroll = Math.min(scrollY, 700);
  const bgShift = clampedScroll * 0.14;
  const portraitShift = clampedScroll * -0.05;

  return (
    <section aria-labelledby="hero-heading" className="relative bg-[#FFFFFF]">
      <div className="relative overflow-hidden bg-[#05101e]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 bottom-0 left-0 hidden w-full bg-gradient-to-br from-[#fde8b8] via-[#fcdd96] to-[#d4af5a] will-change-transform lg:block lg:w-[34%]"
          style={{ transform: `translate3d(0, ${bgShift}px, 0)` }}
        />

        <img
          src="images/logo-emblem.png"
          alt=""
          aria-hidden="true"
          width={560}
          height={560}
          loading="lazy"
          style={{ transform: `translate3d(0, ${bgShift * 0.6}px, 0)` }}
          className="pointer-events-none absolute -right-24 -top-4 hidden h-[560px] w-[560px] select-none object-contain opacity-[0.06] will-change-transform lg:block xl:-right-28 xl:h-[650px] xl:w-[650px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pb-32 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-6">
              <p
                className="animate-hero-enter text-xs font-semibold uppercase tracking-[0.16em] text-[#fcdd96]"
                style={{ animationDelay: '0ms' }}
              >
                DIREITO DIGITAL • PROTEÇÃO DE CONTAS
              </p>

              <h1
                id="hero-heading"
                className="animate-hero-enter mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: '90ms' }}
              >
                Conta do Instagram ou WhatsApp suspensa ou hackeada?
              </h1>

              <p
                className="animate-hero-enter mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
                style={{ animationDelay: '170ms' }}
              >
                Quando o suporte da plataforma não resolve, a via judicial permite buscar a{' '}
                <strong className="font-semibold text-white">
                  reativação com pedido de liminar
                </strong>{' '}
                e reparação pelos prejuízos.
              </p>

              <ul
                className="animate-hero-enter mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2"
                style={{ animationDelay: '250ms' }}
                aria-label="Cenários atendidos"
              >
                {HERO_SCOPES.map((scope) => (
                  <li
                    key={scope}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-100"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#fcdd96]" aria-hidden="true" />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>

              <div
                className="animate-hero-enter mt-8 flex flex-col items-start gap-2.5"
                style={{ animationDelay: '330ms' }}
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-gtm-event="whatsapp_hero_click"
                  className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded bg-[#16A34A] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl active:translate-y-0 sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Analisar meu caso pelo WhatsApp</span>
                </a>
                <p className="text-xs font-medium tracking-wide text-slate-400">
                  {LAWYER_INFO.responseSla} • Processo 100% eletrônico
                </p>
              </div>
            </div>

            <div className="order-2 lg:order-1 lg:col-span-5">
              <div
                className="animate-hero-enter relative mx-auto max-w-sm will-change-transform lg:max-w-none"
                style={{
                  animationDelay: '120ms',
                  transform: `translate3d(0, ${portraitShift}px, 0)`,
                }}
              >
                <div className="relative overflow-hidden rounded-lg border border-[#fcdd96]/40 bg-[#0a192c] shadow-2xl">
                  <img
                    src="images/eduardo-xavier-navy.jpg"
                    alt={`${LAWYER_INFO.fullName} - ${LAWYER_INFO.specialty}`}
                    width={1024}
                    height={1024}
                    className="aspect-[4/4.5] w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05101e] via-[#05101e]/75 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded border border-[#fcdd96]/35 bg-[#05101e]/95 px-4 py-3 shadow-xl">
                    <p className="font-display text-lg font-semibold text-white">
                      {LAWYER_INFO.fullName}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#fcdd96]">
                      {LAWYER_INFO.specialty}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEÇÃO 2: Pilares da Atuação Jurídica (separação clara do Hero escuro) */}
      <div
        ref={pillarsReveal.ref}
        className={`reveal-base relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:-mt-16 lg:px-8 ${
          pillarsReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <h2 id="pillars-heading" className="sr-only">
          Pilares da atuação jurídica
        </h2>

        <div
          aria-labelledby="pillars-heading"
          className="grid divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl lg:grid-cols-3 lg:divide-x lg:divide-y-0"
        >
          {LEGAL_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <article
                key={pillar.id}
                className={`group flex flex-col justify-between bg-white p-6 text-[#05101e] transition-colors duration-300 hover:bg-slate-50 sm:p-7 ${
                  pillar.featured ? 'border-t-4 border-t-[#fcdd96]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <Icon
                      className="h-5 w-5 shrink-0 text-[#7c5c18] transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#05101e]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
