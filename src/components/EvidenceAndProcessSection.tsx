import { Check } from 'lucide-react';
import { EVIDENCE_CHECKLIST, ONLINE_PROCESS_STEPS } from '../constants/legalData';
import { useElementParallax, useReveal } from '../hooks/useMotion';

export function EvidenceAndProcessSection() {
  const measuresReveal = useReveal<HTMLDivElement>(0.12);
  const timelineReveal = useReveal<HTMLDivElement>(0.15);
  const { ref: photoFrameRef, offset: photoOffset } = useElementParallax<HTMLDivElement>(24);

  return (
    <section
      aria-labelledby="process-heading"
      className="bg-[#FFFFFF] py-16 text-[#05101e] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Como funciona o atendimento (Timeline horizontal enxuta) */}
        <div ref={timelineReveal.ref}>
          <h2
            id="process-heading"
            className={`reveal-base text-center font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl ${
              timelineReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            Como funciona o atendimento online
          </h2>

          <div className="relative mt-10">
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
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#fcdd96] bg-[#05101e] font-display text-lg font-bold text-[#fcdd96] shadow-sm transition-transform duration-300 hover:scale-110">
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

        {/* O que reunir nas primeiras horas (Checklist leve + Foto Parallax) */}
        <div
          ref={measuresReveal.ref}
          className="mt-16 grid items-center gap-10 border-t border-slate-200 pt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2
              className={`reveal-base font-display text-2xl font-semibold leading-tight tracking-tight text-[#05101e] sm:text-3xl ${
                measuresReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              O que reunir para agilizar a análise
            </h2>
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

          <div className="lg:col-span-5">
            <div ref={photoFrameRef} className="overflow-hidden rounded-lg shadow-lg">
              <img
                src="images/legal-office.jpg"
                alt="Escritório de advocacia digital"
                width={960}
                height={540}
                style={{
                  transform: `scale(1.12) translate3d(0, ${photoOffset}px, 0)`,
                }}
                className="aspect-[16/10] w-full object-cover will-change-transform"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
