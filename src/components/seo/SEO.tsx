
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export type SEOProps = {
    title: string;
    description: string;
    image?: string;
    type?: 'website' | 'article';
};

const languageMap: Record<string, string> = {
    en: 'en',
    om: 'om',
    am: 'am',
    so: 'so',
    ti: 'ti',
};

const localeMap: Record<string, string> = {
    en: 'en_US',
    om: 'om_ET',
    am: 'am_ET',
    so: 'so_SO',
    ti: 'ti_ET',
};

const SEO = ({
    title,
    description,
    image = '/logo.png',
    type = 'website',
}: SEOProps) => {
    const { i18n, t } = useTranslation();

    useEffect(() => {
        const language = i18n.resolvedLanguage || i18n.language;
        const languageCode = language.split('-')[0];

        const htmlLanguage = languageMap[languageCode] || 'en';
        const locale = localeMap[languageCode] || 'en_US';

        const absoluteImage = new URL(
            image,
            window.location.origin
        ).href;

        const pathname =
            window.location.pathname === '/'
                ? '/'
                : window.location.pathname.replace(/\/+$/, '');

        const canonicalUrl = `${window.location.origin}${pathname}`;

        const hospitalName = t('hospital.name');

        document.title = `${title} | ${hospitalName}`;
        document.documentElement.lang = htmlLanguage;

        const updateMeta = (
            attribute: 'name' | 'property',
            key: string,
            content: string
        ) => {
            let element = document.querySelector<HTMLMetaElement>(
                `meta[${attribute}="${key}"]`
            );

            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attribute, key);
                document.head.appendChild(element);
            }

            element.content = content;
        };

        // Canonical URL
        let canonical = document.querySelector<HTMLLinkElement>(
            'link[rel="canonical"]'
        );

        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }

        canonical.href = canonicalUrl;

        // Standard SEO metadata
        updateMeta('name', 'description', description);
        updateMeta('name', 'robots', 'index, follow');

        // Open Graph metadata
        updateMeta('property', 'og:title', document.title);
        updateMeta('property', 'og:description', description);
        updateMeta('property', 'og:type', type);
        updateMeta('property', 'og:url', canonicalUrl);
        updateMeta('property', 'og:image', absoluteImage);
        updateMeta('property', 'og:site_name', hospitalName);
        updateMeta('property', 'og:locale', locale);

        // Twitter / X metadata
        updateMeta('name', 'twitter:card', 'summary_large_image');
        updateMeta('name', 'twitter:title', document.title);
        updateMeta('name', 'twitter:description', description);
        updateMeta('name', 'twitter:image', absoluteImage);

    }, [
        title,
        description,
        image,
        type,
        t,
        i18n.language,
        i18n.resolvedLanguage
    ]);

    return null;
};

export default SEO;
