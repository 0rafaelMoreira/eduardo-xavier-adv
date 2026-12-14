import { HERO_STATS, LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useCountUp, useScrollY, useTypewriter } from '../hooks/useMotion';
import { SocialFloatingBadges } from './SocialFloatingBadges';
import { WhatsAppIcon } from './WhatsAppIcon';

const TYPEWRITER_PHRASES = [
  'Recuperação de Contas',
  'Contas Suspensas',
  'Perfis Hackeados',
  'WhatsApp Banido',
] as const;

const AVATAR_STACK = [
  { src: 'images/avatar-1.jpg', alt: 'Cliente atendida' },
  { src: 'images/avatar-2.jpg', alt: 'Cliente atendido' },
  { src: 'images/avatar-3.jpg', alt: 'Cliente atendida' },
  { src: 'images/avatar-4.jpg', alt: 'Cliente atendido' },
  { src: 'images/avatar-5.jpg', alt: 'Cliente atendida' },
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

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-4.5rem)] items-end overflow-hidden bg-[#05101e] text-white"
    >
      {/* Brilho sutil curvo no fundo direito com respiração suave */}
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -right-24 top-1/2 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle_at_center,rgba(24,58,100,0.52)_0%,rgba(5,16,30,0)_68%)] will-change-transform"
      />

      {/* Marca d'água sutil do emblema no fundo */}
      <img
        src="images/logo-emblem.png"
        alt=""
        aria-hidden="true"
        width={640}
        height={640}
        loading="lazy"
        style={{ transform: `translate3d(0, ${emblemShift}px, 0)` }}
        className="pointer-events-none absolute -right-20 top-1/2 hidden h-[600px] w-[600px] -translate-y-1/2 select-none object-contain opacity-[0.07] will-change-transform lg:block xl:-right-24 xl:h-[700px] xl:w-[700px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-0 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          {/* Esquerda: Nome + Headline Typewriter + Avatares + Contador + CTA */}
          <div className="lg:col-span-6 lg:pb-24 lg:pt-8">
            <p
              className="animate-hero-enter font-display text-sm font-medium uppercase tracking-[0.28em] text-[#fcdd96] sm:text-base"
              style={{ animationDelay: '0ms' }}
            >
              EDUARDO XAVIER
            </p>

            <h1
              id="hero-heading"
              className="animate-hero-enter mt-4 min-h-[4.8rem] font-sans text-3xl font-normal leading-snug tracking-tight text-white sm:min-h-[4rem] sm:text-4xl lg:text-[2.5rem]"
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
                  <img
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full border-2 border-[#05101e] object-cover shadow-sm transition-transform duration-200 ease-out hover:z-10 hover:-translate-y-1 hover:scale-110"
                    loading="eager"
                  />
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
                className="btn-cta-sheen inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded bg-[#16A34A] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Analisar meu caso pelo WhatsApp</span>
              </a>
              <p className="text-xs font-medium tracking-wide text-slate-400">
                {LAWYER_INFO.responseSla} • Processo 100% eletrônico
              </p>
            </div>
          </div>

          {/* Direita: Retrato Recortado ancorado na base do Hero (sem corte flutuante) */}
          <div className="self-end lg:col-span-6">
            <div
              className="animate-hero-enter relative mx-auto max-w-lg lg:max-w-none lg:origin-bottom lg:scale-105"
              style={{ animationDelay: '120ms' }}
            >
              <SocialFloatingBadges />
              <img
                src="images/eduardo-xavier-perfil.png"
                alt={`${LAWYER_INFO.fullName} - ${LAWYER_INFO.specialty}`}
                width={1024}
                height={1024}
                className="block aspect-square w-full object-contain object-bottom"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05101e] via-[#05101e]/60 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
