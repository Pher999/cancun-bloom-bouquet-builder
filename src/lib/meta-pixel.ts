// AQUÍ VA EL PIXEL DE META: PageView / Lead
// Instalar aquí el código base con el ID real de Meta, después de configurar
// el consentimiento publicitario. No se instala un Pixel ficticio.
// Estos eventos se conectan a un Pixel autorizado ya instalado; sin él no se envían.
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    happyFlowersAdvertisingConsent?: boolean;
  }
}
export function trackMetaEvent(event: 'PageView' | 'Lead') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('happyflowers:meta', { detail: { event } }));
  if (window.happyFlowersAdvertisingConsent === true && !('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) {
    window.fbq?.('track', event);
  }
}
