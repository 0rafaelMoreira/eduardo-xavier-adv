import { Check } from 'lucide-react';
import { EVIDENCE_CHECKLIST, ONLINE_PROCESS_STEPS } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';

export function EvidenceAndProcessSection() {
  const timelineReveal = useReveal<HTMLDivElement>(0.15);
  const measuresReveal = useReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="trajetoria"
      aria-labelledby="process-heading"
      className="bg-[#F8FAFC] py-16 text-[#05101e] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Passo a passo (Timeline horizontal) */}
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

        {/* O que reunir (Checklist enxuto em 2 colunas) */}
        <div
          ref={measuresReveal.ref}
          className="mt-16 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
        >
          <div
            className={`reveal-base max-w-2xl ${
              measuresReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[#05101e] sm:text-3xl">
              O que reunir para agilizar a análise
            </h3>
            <p className="mt-2 text-base text-[#475569]">
              Se possível, separe esses registros antes de enviar mensagem:
            </p>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {EVIDENCE_CHECKLIST.map((item, idx) => (
              <li
                key={item}
                style={{ transitionDelay: `${90 + idx * 60}ms` }}
                className={`reveal-base flex items-start gap-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-[#05101e] sm:text-base ${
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
    </section>
  );
}
