import { ArrowUpRight, Newspaper } from 'lucide-react';
import { MEDIA_FEATURES } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';

export function MediaFeaturesSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      id="midia"
      ref={ref}
      aria-labelledby="media-heading"
      className="bg-[#05101e] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-base mx-auto max-w-2xl text-center ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#fcdd96]">
            <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Imprensa e Publicações</span>
          </p>
          <h2
            id="media-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Eduardo Xavier na Mídia
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Matérias e destaques sobre atuação em Direito Digital e recuperação de contas.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {MEDIA_FEATURES.map((item, idx) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ transitionDelay: `${idx * 80}ms` }}
              className={`reveal-base group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#172a42] bg-[#0a192c] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#fcdd96]/70 hover:shadow-2xl hover:shadow-black/40 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="relative overflow-hidden bg-[#05101e]">
                <img
                  src={item.image}
                  alt={item.title}
                  width={640}
                  height={640}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-[#05101e]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#fcdd96] backdrop-blur-sm">
                  {item.source}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-white transition-colors group-hover:text-[#fcdd96]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#fcdd96]">
                  <span>Ver publicação no Instagram</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
