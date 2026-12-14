import { LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.15);

  return (
    <section
      id="sobre"
      ref={ref}
      aria-labelledby="about-heading"
      className="bg-[#FFFFFF] py-16 text-[#05101e] sm:py-20"
    >
      <div
        className={`reveal-base mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Layout 2 colunas estilo Sobre do ricardoleal.digital */}
        <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col items-center text-center lg:col-span-4">
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#05101e] p-4 shadow-xl ring-4 ring-[#fcdd96]/40 transition-all duration-300 hover:scale-105 hover:ring-[#fcdd96]/70">
              <img
                src="images/logo-emblem.png"
                alt={`Emblema ${LAWYER_INFO.officeOrName}`}
                width={112}
                height={112}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <span className="rounded bg-[#05101e] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#fcdd96]">
                Direito Digital
              </span>
              <span className="rounded bg-[#05101e] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#fcdd96]">
                Recuperação de Contas
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c5c18]">
              Sobre o Advogado
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
            >
              {LAWYER_INFO.fullName}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Atuação dedicada à defesa de usuários, criadores de conteúdo e empresas contra
              bloqueios indevidos e invasões em plataformas digitais, com análise individualizada
              das provas, transparência sobre riscos processuais e comunicação direta em todas as
              etapas.
            </p>

            <div className="mt-7">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-gtm-event="whatsapp_about_click"
                className="btn-cta-sheen inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-lg"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Conversar com o {LAWYER_INFO.shortName}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
