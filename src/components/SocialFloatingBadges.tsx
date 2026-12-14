import { WhatsAppIcon } from './WhatsAppIcon';

export function SocialFloatingBadges() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
      {/* Instagram (Topo Esquerda) */}
      <div
        className="animate-float-badge absolute left-4 top-8 flex h-12 w-12 items-center justify-center rounded-xl border border-[#fcdd96]/25 bg-[#122643]/85 text-white shadow-lg shadow-black/40 backdrop-blur-sm"
        style={{ animationDelay: '0ms' }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </div>

      {/* TikTok (Meio Esquerda) */}
      <div
        className="animate-float-badge absolute -left-2 top-36 flex h-11 w-11 items-center justify-center rounded-xl border border-[#fcdd96]/25 bg-[#122643]/85 text-white shadow-lg shadow-black/40 backdrop-blur-sm"
        style={{ animationDelay: '600ms' }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.24 8.24 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.22Z" />
        </svg>
      </div>

      {/* WhatsApp (Inferior Esquerda) */}
      <div
        className="animate-float-badge absolute bottom-24 left-2 flex h-11 w-11 items-center justify-center rounded-xl border border-[#fcdd96]/25 bg-[#122643]/85 text-white shadow-lg shadow-black/40 backdrop-blur-sm"
        style={{ animationDelay: '1200ms' }}
      >
        <WhatsAppIcon className="h-5 w-5" />
      </div>

      {/* Facebook (Direita Superior) */}
      <div
        className="animate-float-badge absolute right-2 top-24 flex h-11 w-11 items-center justify-center rounded-xl border border-[#fcdd96]/25 bg-[#122643]/85 text-white shadow-lg shadow-black/40 backdrop-blur-sm"
        style={{ animationDelay: '400ms' }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </div>

      {/* Google (Direita Inferior) */}
      <div
        className="animate-float-badge absolute bottom-32 right-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#fcdd96]/25 bg-[#122643]/85 text-white shadow-lg shadow-black/40 backdrop-blur-sm"
        style={{ animationDelay: '900ms' }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24Z" />
        </svg>
      </div>
    </div>
  );
}
