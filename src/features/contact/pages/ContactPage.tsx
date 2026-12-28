
import { useTranslation } from 'react-i18next';

import ContactInfoCard from '../components/ContactInfoCard';
import ContactForm from '../components/ContactForm';
import LocationSection from '../components/LocationSection';
import SEO from '../../../components/seo/SEO';
import { contactInfo } from '../data/contactInfo';

import '../styles/contact.css';

const ContactPage = () => {
    const { t } = useTranslation();

    return (
        <main className="contact-page">
            <SEO
                title={t('contact.hero.title')}
                description={t('contact.hero.description')}
            />
            {/* Hero */}
            <section className="contact-hero">
                <div className="contact-hero-overlay" />

                <div className="contact-hero-content">
                    <span className="contact-hero-eyebrow">
                        {t('contact.hero.eyebrow')}
                    </span>

                    <h1>{t('contact.hero.title')}</h1>

                    <p>{t('contact.hero.description')}</p>

                    <a href="#contact-information" className="contact-hero-button">
                        {t('contact.hero.button')}
                    </a>
                </div>
            </section>

            {/* Contact Information */}
            <section
                className="contact-information-section"
                id="contact-information"
            >
                <div className="contact-section-heading">
                    <span className="contact-section-eyebrow">
                        {t('contact.info.eyebrow')}
                    </span>

                    <h2>{t('contact.info.heading')}</h2>

                    <p>{t('contact.info.description')}</p>
                </div>

                <div className="contact-info-grid">
                    {contactInfo.map((item) => (
                        <ContactInfoCard
                            key={item.id}
                            icon={item.icon}
                            title={t(item.titleKey)}
                            value={
                                item.value ||
                                t(item.fallbackKey)
                            }
                        />
                    ))}
                </div>
            </section>

            {/* Location */}
            <LocationSection />

            {/* Emergency Guidance */}
            <section className="contact-emergency-section">
                <div className="contact-emergency-content">
                    <span className="contact-emergency-label">
                        {t('contact.emergency.label')}
                    </span>

                    <h2>{t('contact.emergency.title')}</h2>

                    <p>{t('contact.emergency.description')}</p>

                    <strong>
                        {t('contact.emergency.instruction')}
                    </strong>
                </div>
            </section>

            {/* Contact Form */}
            <ContactForm />
        </main>
    );
};

export default ContactPage;
