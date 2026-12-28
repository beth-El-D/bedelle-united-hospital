
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en/translation.json';
import om from './locales/om/translation.json';
import am from './locales/am/translation.json';
import so from './locales/so/translation.json';
import ti from './locales/ti/translation.json';

const resources = {
    en: { translation: en },
    om: { translation: om },
    am: { translation: am },
    so: { translation: so },
    ti: { translation: ti },
};

i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    supportedLngs: ['en', 'om', 'am', 'so', 'ti'],
    interpolation: {
        escapeValue: false,
    },
    react: {
        useSuspense: false,
    },
});

export default i18n;
