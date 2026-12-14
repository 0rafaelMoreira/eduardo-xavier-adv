import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={ref}
      aria-labelledby="faq-heading"
      className="border-t border-slate-200 bg-[#F8FAFC] py-16 text-[#05101e] sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-base text-center ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c5c18]">
            Dúvidas Comuns
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
          >
            Perguntas Frequentes
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#475569]">
            Esclarecimentos objetivos sobre prazos, atendimento à distância e documentos iniciais.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                style={{ transitionDelay: `${idx * 55}ms` }}
                className={`reveal-base py-1 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-display text-lg font-semibold text-[#05101e] transition-colors hover:text-[#7c5c18] sm:text-xl"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#7c5c18] transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
