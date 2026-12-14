import { LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      aria-labelledby="about-heading"
      className="border-y border-slate-200 bg-[#F8FAFC] py-14 text-[#05101e] sm:py-16"
    >
      <div
        className={`reveal-base mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#05101e] p-2 shadow-md">
          <img
            src="images/logo-emblem.png"
            alt={`Emblema ${LAWYER_INFO.officeOrName}`}
            width={56}
            height={56}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </div>

        <h2
          id="about-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
        >
          {LAWYER_INFO.fullName}
        </h2>

        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          Atuação dedicada à defesa de usuários, criadores e empresas contra bloqueios indevidos e
          invasões em plataformas digitais, com análise individualizada das provas e comunicação
          direta em todas as etapas.
        </p>

        <div className="mt-7 flex justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-gtm-event="whatsapp_about_click"
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-lg active:translate-y-0"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Conversar com o {LAWYER_INFO.shortName}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
