/** @type {import('astro-i18next').AstroI18nextConfig} */
export default {
    baseLanguage: "en",
    defaultLocale: "en",
    fallbackLng: "en",
    locales: ["en", "pt"],
    load: ["server", "client"], // load i18next server and client side
    i18nextServerPlugins: {
        "{initReactI18next}": "react-i18next",
    },
    i18nextClientPlugins: {
        "{initReactI18next}": "react-i18next",
    },
};