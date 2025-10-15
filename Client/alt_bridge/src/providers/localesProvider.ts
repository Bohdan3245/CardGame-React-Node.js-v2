import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    supportedLngs: ["en", "uk"],
    defaultNS: "translation",
    resources: {
      en: {
        translation: (await import("../locales/en/translation.json")).default,
      },
      uk: {
        translation: (await import("../locales/uk/translation.json")).default,
      },
    },
    interpolation: { escapeValue: false },
  });

export default i18n;
