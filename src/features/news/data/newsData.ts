
export type NewsArticle = {
    id: string;
    category: 'announcement' | 'healthInformation' | 'hospitalUpdate';
    image: string;
    publishedAt: string | null;
};

export const newsArticles: NewsArticle[] = [
    {
        id: 'hospital-announcement',
        category: 'announcement',
        image: '/images/hospital-hero.webp',
        publishedAt: null,
    },
    {
        id: 'community-health-information',
        category: 'healthInformation',
        image: '/images/hospital-hero.webp',
        publishedAt: null,
    },
    {
        id: 'patient-visit-guidance',
        category: 'hospitalUpdate',
        image: '/images/hospital-hero.webp',
        publishedAt: null,
    },
];
