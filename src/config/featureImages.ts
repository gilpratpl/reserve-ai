import type { Language } from "@/i18n/LanguageContext";

import scheduleEs from "@/assets/chat-real-es.png";
import scheduleCa from "@/assets/chat-real-ca.png";
import scheduleIt from "@/assets/chat-real-it.png";
import scheduleEn from "@/assets/chat-real-en.png";

export type FeatureImageKeys = "schedule";

const imagesByLanguage: Record<Language, Record<FeatureImageKeys, string>> = {
  es: { schedule: scheduleEs },
  en: { schedule: scheduleEn },
  ca: { schedule: scheduleCa },
  it: { schedule: scheduleIt },
};

export const getFeatureImages = (language: Language): Record<FeatureImageKeys, string> =>
  imagesByLanguage[language];
