
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const HomeIntroduction = () => {
    const { t } = useTranslation();

    return (
        <section className="intro-section" id="about">

            <div className="container intro-container">

                <div className="intro-image-wrapper">
                    <img
                        src="/images/hospital-hero.png"
                        alt={t('home.intro.imageAlt')}
                        className="intro-image"
                        loading="lazy"
                    />

                    <div className="intro-image-label">
                        <CheckCircle2 size={19} />
                        <span>Bedelle, Oromia, Ethiopia</span>
                    </div>

                    <div className="intro-image-decoration" />
                </div>

                <div className="intro-content">

                    <span className="section-eyebrow">
                        {t('home.intro.eyebrow')}
                    </span>

                    <h2 className="intro-title">
                        {t('home.intro.title')}
                    </h2>

                    <div className="intro-accent" />

                    <p className="intro-description">
                        {t('home.intro.description')}
                    </p>

                    <p className="intro-description intro-description-secondary">
                        {t('home.intro.descriptionTwo')}
                    </p>

                    <Link
                        to="/about"
                        className="intro-button"
                    >
                        {t('home.intro.button')}
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </div>

        </section>
    );
};

export default HomeIntroduction;

