
import { ArrowRight, HeartPulse, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
    const { t } = useTranslation();

    return (
        <section className="hero-section">

            {/* Background image */}
            <div className="hero-background">
                <img
                    src="public\images\hospital-hero.png"
                    alt={t('home.hero.imageAlt')}
                    className="hero-background-image"
                    fetchPriority="high"
                />
            </div>

            {/* Dark gradient overlay */}
            <div className="hero-overlay" />

            {/* Decorative elements */}
            <div className="hero-decoration hero-decoration-one" />
            <div className="hero-decoration hero-decoration-two" />

            <div className="container hero-container">

                <div className="hero-content">

                    <div className="hero-eyebrow">
                        <HeartPulse size={18} />
                        <span>{t('home.hero.eyebrow')}</span>
                    </div>

                    <div className="hero-title-motion">
                        <h1 className="hero-title">
                            {t('home.hero.title')}
                        </h1>
                    </div>

                    <p className="hero-description">
                        {t('home.hero.description')}
                    </p>

                    <div className="hero-actions">

                        <Link
                            to="/services"
                            className="hero-button hero-button-primary"
                        >
                            {t('home.hero.primaryButton')}
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/contact"
                            className="hero-button hero-button-secondary"
                        >
                            {t('home.hero.secondaryButton')}
                        </Link>

                    </div>

                    <div className="hero-location">
                        <MapPin size={16} />
                        <span>Bedelle, Oromia, Ethiopia</span>
                    </div>

                </div>

            </div>

            <div className="hero-bottom-indicator">
                <span />
                <span />
                <span />
            </div>

        </section>
    );
};

export default HeroSection;
