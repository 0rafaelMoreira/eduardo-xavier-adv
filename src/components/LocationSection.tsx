import { ExternalLink, MapPin } from 'lucide-react';
import { LAWYER_INFO, WHATSAPP_URL } from '../constants/legalData';
import { useReveal } from '../hooks/useMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LocationSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      id="localizacao"
      ref={ref}
      aria-labelledby="location-heading"
      className="border-t border-slate-200 bg-[#FFFFFF] py-16 text-[#05101e] sm:py-20"
    >
      <div
        className={`reveal-base mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7c5c18]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atendimento Presencial e Online</span>
            </p>

            <h2
              id="location-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#05101e] sm:text-4xl"
            >
              Onde fica o escritório
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              <strong className="font-semibold text-[#05101e]">Eduardo Xavier Advogados</strong>{' '}
              realiza atendimento remoto para todo o Brasil e atendimento presencial mediante
              agendamento prévio.
            </p>

            <p className="mt-3 text-sm font-medium text-[#05101e]">{LAWYER_INFO.address}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={LAWYER_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded bg-[#05101e] px-5 py-3 text-sm font-semibold text-[#fcdd96] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a192c] hover:shadow-lg"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-gtm-event="whatsapp_location_click"
                className="btn-cta-sheen inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-lg"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Agendar atendimento</span>
              </a>
            </div>
          </div>

          {/* Fachada do escritório + Google Maps lado a lado */}
          <div className="grid gap-4 sm:grid-cols-12 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] shadow-lg sm:col-span-5">
              <img
                src="images/fachada-escritorio.jpg"
                alt="Fachada do escritório Eduardo Xavier Advogados"
                width={720}
                height={960}
                loading="lazy"
                className="h-[300px] w-full object-cover object-center sm:h-[360px]"
              />
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] shadow-lg sm:col-span-7">
              <iframe
                title="Localização de Eduardo Xavier Advogados no Google Maps"
                src={LAWYER_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full border-0 sm:h-[360px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
