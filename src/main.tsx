import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

// Dispara eventos data-gtm-event no dataLayer para rastreamento de conversões
document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  const tracked = target?.closest<HTMLElement>('[data-gtm-event]');
  if (tracked?.dataset.gtmEvent) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: tracked.dataset.gtmEvent,
      link_url: tracked.getAttribute('href') ?? undefined,
    });
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
