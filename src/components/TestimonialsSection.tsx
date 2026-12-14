import { ExternalLink, Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      id="depoimentos"
      ref={ref}
      aria-labelledby="testimonials-heading"
      className="border-t border-slate-200 bg-[#FFFFFF] py-16 text-[#05101e] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-base mx-auto max-w-2xl text-center ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-1.5 shadow-sm">
            <GoogleGIcon />
            <span className="text-sm font-bold text-[#05101e]">{GOOGLE_REVIEWS.rating}</span>
            <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-medium text-[#475569]">
              {GOOGLE_REVIEWS.reviewCountLabel}
            </span>
          </div>

          <h2
            id="testimonials-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
          >
            O que dizem nossos clientes
          </h2>
          <p className="mt-2.5 text-base text-[#475569]">
            Relatos de quem buscou orientação jurídica para recuperar o acesso às suas contas.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GOOGLE_REVIEWS.items.map((review, idx) => (
            <article
              key={review.id}
              style={{ transitionDelay: `${idx * 80}ms` }}
              className={`reveal-base flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#05101e]/30 hover:bg-white hover:shadow-xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <GoogleGIcon />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#05101e]">“{review.text}”</p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4">
                <img
                  src={review.avatar}
                  alt={review.author}
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#05101e]">{review.author}</p>
                  <p className="truncate text-xs text-[#475569]">{review.context}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2">
          <a
            href={GOOGLE_REVIEWS.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#05101e] transition-colors hover:border-[#05101e] hover:bg-slate-50"
          >
            <GoogleGIcon />
            <span>Ver avaliações no Google</span>
            <ExternalLink className="h-4 w-4 text-[#475569]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
