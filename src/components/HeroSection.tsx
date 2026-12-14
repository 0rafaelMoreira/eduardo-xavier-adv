import { Check } from 'lucide-react';
import { HERO_SCOPES, HERO_STATS, LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useCountUp, useScrollY } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const scrollY = useScrollY();
  const { ref: counterRef, value: recoveredCount } = useCountUp<HTMLDivElement>(
    HERO_STATS.recoveredAccountsTarget,
    1500,
  );
  const clampedScroll = Math.min(scrollY, 700);
  const emblemShift = clampedScroll * 0.1;
  const portraitShift = clampedScroll * -0.05;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#05101e] text-white"
    >
      {/* Marca d'água sutil do emblema no fundo */}
      <img
        src="images/logo-emblem.png"
        alt=""
        aria-hidden="true"
        width={580}
        height={580}
        loading="lazy"
        style={{ transform: `translate3d(0, ${emblemShift}px, 0)` }}
        className="pointer-events-none absolute -right-24 -top-6 hidden h-[560px] w-[560px] select-none object-contain opacity-[0.06] will-change-transform lg:block xl:-right-28 xl:h-[650px] xl:w-[650px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-0 lg:pt-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Esquerda: Proposta de Valor + CTA (padrão ricardoleal.digital) */}
          <div className="lg:col-span-6 lg:pb-20">
            <p
              className="animate-hero-enter text-xs font-semibold uppercase tracking-[0.18em] text-[#fcdd96]"
              style={{ animationDelay: '0ms' }}
            >
              DIREITO DIGITAL • RECUPERAÇÃO DE CONTAS
            </p>

            <h1
              id="hero-heading"
              className="animate-hero-enter mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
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
                reativação com pedido de tutela de urgência (liminar)
              </strong>{' '}
              e reparação pelos prejuízos causados.
            </p>

            <ul
              className="animate-hero-enter mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2"
              style={{ animationDelay: '240ms' }}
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
              className="animate-hero-enter mt-8 flex flex-col items-start gap-3"
              style={{ animationDelay: '320ms' }}
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-gtm-event="whatsapp_hero_click"
                className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded bg-[#16A34A] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Analisar meu caso pelo WhatsApp</span>
              </a>
              <p className="text-xs font-medium tracking-wide text-slate-400">
                {LAWYER_INFO.responseSla} • Processo 100% eletrônico
              </p>
            </div>

            {/* Faixa de Destaques com contador animado de contas recuperadas */}
            <div
              ref={counterRef}
              className="animate-hero-enter mt-10 grid grid-cols-3 gap-4 border-t border-[#172a42] pt-6"
              style={{ animationDelay: '390ms' }}
            >
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#fcdd96] sm:text-3xl">
                  {HERO_STATS.recoveredAccountsPrefix}
                  {recoveredCount}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">{HERO_STATS.recoveredAccountsLabel}</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#fcdd96] sm:text-3xl">100%</p>
                <p className="mt-0.5 text-xs text-slate-300">Processo Eletrônico</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#fcdd96] sm:text-3xl">Brasil</p>
                <p className="mt-0.5 text-xs text-slate-300">Atendimento Online</p>
              </div>
            </div>
          </div>

          {/* Direita: Retrato Profissional Amplo e Integrado ao Fundo */}
          <div className="lg:col-span-6">
            <div
              className="animate-hero-enter relative mx-auto max-w-md will-change-transform lg:max-w-none"
              style={{
                animationDelay: '120ms',
                transform: `translate3d(0, ${portraitShift}px, 0)`,
              }}
            >
              <div className="relative">
                <img
                  src="images/eduardo-xavier-navy.jpg"
                  alt={`${LAWYER_INFO.fullName} - ${LAWYER_INFO.specialty}`}
                  width={1024}
                  height={1024}
                  className="aspect-square w-full object-cover object-top"
                  loading="eager"
                />
                {/* Fusão suave nas bordas laterais e inferior com o fundo #05101e */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, #05101e 2%, rgba(5,16,30,0.65) 20%, transparent 45%), linear-gradient(to right, #05101e 0%, transparent 14%, transparent 86%, #05101e 100%)',
                  }}
                />
                <div className="absolute inset-x-4 bottom-4 text-center sm:text-left">
                  <p className="font-display text-xl font-semibold text-white">
                    {LAWYER_INFO.fullName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium tracking-wide text-[#fcdd96]">
                    {LAWYER_INFO.specialty}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
