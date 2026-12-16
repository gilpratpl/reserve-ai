import type { Language } from "@/i18n/LanguageContext";

export const WEB3FORMS_ACCESS_KEY = "ca7997fe-79f9-4c33-9a37-2d71621ebbe2";
export const CONTACT_EMAIL = "info@ndxai.eu";
export const CONTACT_PHONE_DISPLAY = "+34 651 590 000";
export const CONTACT_PHONE_RAW = "34651590000";
export const DEMO_AUTO_LOGIN_URL = "https://reserbot.ndxai.eu/login?demo=1";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const trackMetaEvent = (
  eventName: "Lead" | "Contact" | "ViewContent",
  params?: Record<string, unknown>,
) => {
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

export const submitWeb3Form = async (form: HTMLFormElement, subject: string): Promise<boolean> => {
  const formData = new FormData(form);
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("subject", subject);
  formData.append("from_name", "Reserbot Web");

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) return false;
  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
};
