import type { Language } from "@/i18n/LanguageContext";

export const FORMSPREE_FORM_ID = "xkoaewva";
export const CONTACT_EMAIL = "info@ndxai.eu";
export const CONTACT_PHONE_DISPLAY = "+34 651 590 000";
export const CONTACT_PHONE_RAW = "34651590000";
export const DEMO_AUTO_LOGIN_URL = "https://reserbot.ndxai.eu/login?demo=1";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const trackMetaEvent = (eventName: "Lead" | "Contact" | "ViewContent", params?: Record<string, unknown>) => {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", eventName, params);
  }
};

export const getWhatsAppUrl = (language: Language, customText?: string) => {
  const defaultMessages: Record<Language, string> = {
    es: "Hola, me interesa Reserbot para mi restaurante. ¿Podemos hablar?",
    ca: "Hola, m'interessa Reserbot per al meu restaurant. En podem parlar?",
    en: "Hi, I'm interested in Reserbot for my restaurant. Can we talk?",
    it: "Ciao, sono interessato a Reserbot per il mio ristorante. Possiamo parlarne?",
  };
  const text = encodeURIComponent(customText ?? defaultMessages[language]);
  return `https://wa.me/${CONTACT_PHONE_RAW}?text=${text}`;
};
