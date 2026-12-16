
import {
    Building2,
    HeartHandshake,
    Languages,
    Stethoscope,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WhyChooseUsSection = () => {
    const { t } = useTranslation();

    const features = [
        {
            key: 'community',
            icon: <HeartHandshake size={27} />,
        },
        {
            key: 'healthcare',
            icon: <Stethoscope size={27} />,
        },
        {
            key: 'information',
            icon: <Building2 size={27} />,
        },
        {
            key: 'accessibility',
            icon: <Languages size={27} />,
        },
    ];

    return (
        <section className="why-choose-section">
            <div className="why-choose-container">
                <div className="why-choose-heading">
                    <span className="why-choose-eyebrow">
                        {t('home.whyChoose.eyebrow')}
                    </span>

                    <h2>{t('home.whyChoose.title')}</h2>

                    <p>{t('home.whyChoose.description')}</p>
                </div>

                <div className="why-choose-grid">
                    {features.map((feature, index) => (
                        <article
                            className="why-choose-card"
                            key={feature.key}
                            style={{ animationDelay: `${index * 0.12}s` }}
                        >
                            <div className="why-choose-icon">
                                {feature.icon}
                            </div>

                            <h3>
                                {t(`home.whyChoose.items.${feature.key}.title`)}
                            </h3>

                            <p>
                                {t(`home.whyChoose.items.${feature.key}.description`)}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUsSection;
