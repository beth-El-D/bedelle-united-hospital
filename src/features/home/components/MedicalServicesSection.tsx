
import {
    Activity,
    ArrowRight,
    Building2,
    ClipboardList,
    HeartPulse,
    MapPin,
    Stethoscope,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const MedicalServicesSection = () => {
    const { t } = useTranslation();

    const services = [
        {
            key: 'outpatient',
            icon: Stethoscope,
        },
        {
            key: 'inpatient',
            icon: Building2,
        },
        {
            key: 'emergency',
            icon: HeartPulse,
        },
        {
            key: 'diagnostics',
            icon: Activity,
        },
        {
            key: 'maternal',
            icon: ClipboardList,
        },
        {
            key: 'pharmacy',
            icon: MapPin,
        },
    ];

    return (
        <section className="medical-services-section">
            <div className="medical-services-container">
                <div className="medical-services-heading">
                    <span className="medical-services-eyebrow">
                        {t('home.medicalServices.eyebrow')}
                    </span>

                    <h2 className="medical-services-title">
                        {t('home.medicalServices.title')}
                    </h2>

                    <p className="medical-services-description">
                        {t('home.medicalServices.description')}
                    </p>
                </div>

                <div className="medical-services-grid">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <article
                                className="medical-service-card"
                                key={service.key}
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="medical-service-icon">
                                    <Icon size={27} strokeWidth={1.8} />
                                </div>

                                <h3>
                                    {t(`home.medicalServices.items.${service.key}.title`)}
                                </h3>

                                <p>
                                    {t(
                                        `home.medicalServices.items.${service.key}.description`,
                                    )}
                                </p>

                                <Link
                                    to="/services"
                                    className="medical-service-link"
                                >
                                    {t('home.medicalServices.learnMore')}
                                    <ArrowRight size={16} />
                                </Link>
                            </article>
                        );
                    })}
                </div>

                <div className="medical-services-footer">
                    <Link to="/services" className="medical-services-button">
                        {t('home.medicalServices.viewAll')}
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default MedicalServicesSection;
