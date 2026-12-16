
import {
    ArrowUpRight,
    Stethoscope,
    Building2,
    ClipboardList,
    MapPin,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const QuickAccessSection = () => {
    const { t } = useTranslation();

    const items = [
        {
            key: 'services',
            icon: Stethoscope,
            path: '/services',
        },
        {
            key: 'departments',
            icon: Building2,
            path: '/departments',
        },
        {
            key: 'patients',
            icon: ClipboardList,
            path: '/patient-information',
        },
        {
            key: 'contact',
            icon: MapPin,
            path: '/contact',
        },
    ];

    return (
        <section className="quick-access-section" id="quick-access">

            <div className="container">

                <div className="quick-access-heading">

                    <span className="section-eyebrow">
                        {t('home.quickAccess.eyebrow')}
                    </span>

                    <h2 className="quick-access-title">
                        {t('home.quickAccess.title')}
                    </h2>

                    <p className="quick-access-description">
                        {t('home.quickAccess.description')}
                    </p>

                </div>

                <div className="quick-access-grid">

                    {items.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.key}
                                to={item.path}
                                className="quick-access-card"
                                style={{
                                    animationDelay: `${index * 0.12}s`,
                                }}
                            >

                                <div className="quick-access-card-top">
                                    <div className="quick-access-icon">
                                        <Icon size={25} strokeWidth={1.8} />
                                    </div>

                                    <ArrowUpRight
                                        size={21}
                                        className="quick-access-arrow"
                                    />
                                </div>

                                <h3>
                                    {t(`home.quickAccess.${item.key}.title`)}
                                </h3>

                                <p>
                                    {t(`home.quickAccess.${item.key}.description`)}
                                </p>

                                <span className="quick-access-link">
                                    {t('home.quickAccess.link')}
                                    <ArrowUpRight size={15} />
                                </span>

                            </Link>
                        );
                    })}

                </div>

            </div>

        </section>
    );
};

export default QuickAccessSection;
