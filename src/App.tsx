import { AboutSection } from './components/AboutSection';
import { EvidenceAndProcessSection } from './components/EvidenceAndProcessSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FooterCta } from './components/FooterCta';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MediaFeaturesSection } from './components/MediaFeaturesSection';
import { ScenariosSection } from './components/ScenariosSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#05101e]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#05101e] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#fcdd96]"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
        <ScenariosSection />
        <EvidenceAndProcessSection />
        <AboutSection />
        <MediaFeaturesSection />
        <TestimonialsSection />
        <FaqSection />
        <LocationSection />
      </main>

      <FooterCta />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
