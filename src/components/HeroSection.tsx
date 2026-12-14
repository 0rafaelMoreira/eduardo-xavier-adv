import { HERO_STATS, LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useCountUp, useScrollY, useTypewriter } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

const TYPEWRITER_PHRASES = [
  'Recuperação de Contas',
  'Contas Suspensas',
  'Perfis Hackeados',
  'WhatsApp Banido',
] as const;

const AVATAR_STACK = [
  { initials: 'MS', bg: 'bg-[#fcdd96] text-[#05101e]' },
  { initials: 'CH', bg: 'bg-[#172a42] text-white' },
  { initials: 'FL', bg: 'bg-[#d4af5a] text-[#05101e]' },
  { initials: 'RP', bg: 'bg-[#0a192c] text-[#fcdd96]' },
  { initials: 'AL', bg: 'bg-slate-200 text-[#05101e]' },
] as const;

export function HeroSection() {
  const scrollY = useScrollY();
  const typedPhrase = useTypewriter(TYPEWRITER_PHRASES);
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
      {/* Brilho sutil curvo no fundo direito (estilo referência) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(23,55,94,0.45)_0%,rgba(5,16,30,0)_70%)]"
      />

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

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pb-0 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Esquerda: Nome + Headline Typewriter + Avatares + Contador + CTA */}
          <div className="lg:col-span-6 lg:pb-20">
            <p
              className="animate-hero-enter font-display text-sm font-medium uppercase tracking-[0.26em] text-[#fcdd96] sm:text-base"
              style={{ animationDelay: '0ms' }}
            >
              EDUARDO XAVIER
            </p>

            <h1
              id="hero-heading"
              className="animate-hero-enter mt-3 min-h-[4.2rem] font-sans text-2xl font-normal leading-snug tracking-tight text-white sm:min-h-[3.5rem] sm:text-3xl lg:text-[2.15rem]"
              style={{ animationDelay: '80ms' }}
            >
              Especialista em{' '}
              <strong className="font-bold text-white">
                {typedPhrase}
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#fcdd96] align-middle"
                />
              </strong>
            </h1>

            {/* Avatares sobrepostos + Contador animado */}
            <div
              ref={counterRef}
              className="animate-hero-enter mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '160ms' }}
            >
              <div className="flex -space-x-2.5" aria-hidden="true">
                {AVATAR_STACK.map((avatar) => (
                  <span
                    key={avatar.initials}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#05101e] text-[11px] font-bold shadow-sm ${avatar.bg}`}
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-200 sm:text-base">
                <strong className="font-bold tabular-nums text-white">
                  {HERO_STATS.recoveredAccountsPrefix}
                  {recoveredCount}
                </strong>{' '}
                <span className="text-slate-300">contas recuperadas</span>
              </p>
            </div>

            {/* CTA Principal */}
            <div
              className="animate-hero-enter mt-8 flex flex-col items-start gap-2.5"
              style={{ animationDelay: '240ms' }}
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
          </div>

          {/* Direita: Retrato Amplo e Limpo (sem caixa flutuante) */}
          <div className="self-end lg:col-span-6">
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
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, #05101e 2%, rgba(5,16,30,0.55) 18%, transparent 40%), linear-gradient(to right, #05101e 0%, transparent 14%, transparent 86%, #05101e 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
