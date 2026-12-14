import { Check } from 'lucide-react';
import { HERO_SCOPES, LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useScrollY } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const scrollY = useScrollY();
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

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Esquerda: Proposta de Valor + CTA (padrão ricardoleal.digital) */}
          <div className="lg:col-span-7">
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

            {/* Faixa de Destaques (substituindo contadores comerciais com sobriedade OAB) */}
            <div
              className="animate-hero-enter mt-10 grid grid-cols-3 gap-4 border-t border-[#172a42] pt-6"
              style={{ animationDelay: '390ms' }}
            >
              <div>
                <p className="font-display text-xl font-bold text-[#fcdd96] sm:text-2xl">100%</p>
                <p className="mt-0.5 text-xs text-slate-300">Processo Eletrônico</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#fcdd96] sm:text-2xl">Brasil</p>
                <p className="mt-0.5 text-xs text-slate-300">Atendimento Online</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#fcdd96] sm:text-2xl">Liminar</p>
                <p className="mt-0.5 text-xs text-slate-300">Pedido de Urgência</p>
              </div>
            </div>
          </div>

          {/* Direita: Retrato Profissional */}
          <div className="lg:col-span-5">
            <div
              className="animate-hero-enter relative mx-auto max-w-sm will-change-transform lg:max-w-none"
              style={{
                animationDelay: '120ms',
                transform: `translate3d(0, ${portraitShift}px, 0)`,
              }}
            >
              <div className="relative overflow-hidden rounded-xl border border-[#fcdd96]/35 bg-[#0a192c] shadow-2xl">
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
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05101e] via-[#05101e]/75 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-lg border border-[#fcdd96]/30 bg-[#05101e]/95 px-4 py-3 shadow-xl">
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
    </section>
  );
}
