import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-locize-backend';
import { locizePlugin } from 'locize';
import { DateTime } from 'luxon';

const isProduction = import.meta.env.PROD;

const locizeOptions = {
  projectId: import.meta.env.VITE_LOCIZE_PROJECTID as string,
  // only for saveMissing during development: set VITE_LOCIZE_APIKEY in
  // .env.development.local (gitignored), never for a production build
  apiKey: isProduction ? undefined : (import.meta.env.VITE_LOCIZE_APIKEY as string | undefined),
  referenceLng: import.meta.env.VITE_LOCIZE_REFLNG as string,
  version: import.meta.env.VITE_LOCIZE_VERSION as string,
  // the demo project of this example is on the Pro CDN (api.locize.app);
  // a new project is on the Standard CDN, the default: remove this line for it
  // https://www.locize.com/docs/integration/cdn-types-standard-vs-pro
  cdnType: 'pro' as const
};

i18n
  // InContext editor of Locize (opens with ?incontext=true)
  .use(locizePlugin)
  // i18next-locize-backend
  // loads translations from your project, saves new keys to it (saveMissing: true)
  // https://github.com/locize/i18next-locize-backend
  .use(Backend)
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // not needed for react as it escapes by default
    },
    backend: locizeOptions,
    saveMissing: !isProduction // you should not use saveMissing in production
  });

i18n.services.formatter?.add('DATE_HUGE', (value, lng) => {
  return DateTime.fromJSDate(value)
    .setLocale(lng as string)
    .toLocaleString(DateTime.DATE_HUGE);
});

export default i18n;
