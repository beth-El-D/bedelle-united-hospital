
export interface NavigationItem {
    key: string;
    path: string;
}

export const navigationItems: NavigationItem[] = [
    {
        key: 'home',
        path: '/',
    },
    {
        key: 'about',
        path: '/about',
    },
    {
        key: 'services',
        path: '/services',
    },
    {
        key: 'doctors',
        path: '/doctors',
    },
    {
        key: 'patients',
        path: '/patients',
    },
    {
        key: 'news',
        path: '/news',
    },
    {
        key: 'contact',
        path: '/contact',
    },
];
