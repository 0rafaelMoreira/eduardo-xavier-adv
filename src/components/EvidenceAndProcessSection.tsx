import { Check } from 'lucide-react';
import { EVIDENCE_CHECKLIST, ONLINE_PROCESS_STEPS } from '../constants/legalData';
import { useElementParallax, useReveal } from '../hooks/useMotion';

export function EvidenceAndProcessSection() {
  const timelineReveal = useReveal<HTMLDivElement>(0.15);
  const measuresReveal = useReveal<HTMLDivElement>(0.12);
  const { ref: photoFrameRef, offset: photoOffset } = useElementParallax<HTMLDivElement>(24);

  return (
    <section
      id="trajetoria"
      aria-labelledby="process-heading"
      className="bg-[#F8FAFC] py-16 text-[#05101e] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Passo a passo (Timeline horizontal estilo Trajetória ricardoleal.digital) */}
        <div ref={timelineReveal.ref}>
          <div
            className={`reveal-base mx-auto max-w-2xl text-center ${
              timelineReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c5c18]">
              Atendimento 100% Online
            </p>
            <h2
              id="process-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
            >
              Como funciona o atendimento jurídico
            </h2>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className={`absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-[#fcdd96]/40 via-[#05101e]/35 to-[#fcdd96]/40 transition-transform duration-1000 ease-out lg:block ${
                timelineReveal.isVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            />

            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {ONLINE_PROCESS_STEPS.map((step, idx) => (
                <li
                  key={step.number}
                  style={{ transitionDelay: `${100 + idx * 80}ms` }}
                  className={`reveal-base relative flex flex-col items-start lg:items-center lg:text-center ${
                    timelineReveal.isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#fcdd96] bg-[#05101e] font-display text-lg font-bold text-[#fcdd96] shadow-sm ring-0 ring-[#fcdd96]/25 transition-all duration-300 hover:scale-110 hover:ring-4">
                    {step.number}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#05101e]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* O que reunir (2 colunas com foto parallax) */}
        <div
          ref={measuresReveal.ref}
          className="mt-16 grid items-center gap-10 border-t border-slate-200 pt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div ref={photoFrameRef} className="mx-auto max-w-md overflow-hidden rounded-xl shadow-lg lg:max-w-lg">
              <img
                src="images/fachada-escritorio.jpg"
                alt="Fachada do escritório Eduardo Xavier Advogados"
                width={720}
                height={960}
                style={{
                  transform: `scale(1.08) translate3d(0, ${photoOffset}px, 0)`,
                }}
                className="aspect-[4/4.3] w-full object-cover object-center will-change-transform"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3
              className={`reveal-base font-display text-2xl font-semibold leading-tight tracking-tight text-[#05101e] sm:text-3xl ${
                measuresReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              O que reunir para agilizar a análise
            </h3>
            <p
              style={{ transitionDelay: '70ms' }}
              className={`reveal-base mt-2.5 text-base text-[#475569] ${
                measuresReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              Se possível, separe esses registros antes de enviar mensagem:
            </p>

            <ul className="mt-6 space-y-3.5">
              {EVIDENCE_CHECKLIST.map((item, idx) => (
                <li
                  key={item}
                  style={{ transitionDelay: `${110 + idx * 60}ms` }}
                  className={`reveal-base flex items-start gap-3 text-sm leading-relaxed text-[#05101e] sm:text-base ${
                    measuresReveal.isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-4 opacity-0'
                  }`}
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#7c5c18]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
