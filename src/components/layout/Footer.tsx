
import { Link } from 'react-router-dom';
import {
    MapPin,
    Phone,
    Mail,
    Globe,
    ArrowUp,
    HeartPulse,
    UserRound,
} from 'lucide-react';

import { useTranslation } from 'react-i18next';
import { navigationItems } from '../../config/navigation';

const Footer = () => {
    const { t } = useTranslation();

    const handleBackToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <footer className="hospital-footer">
            <div className="container footer-grid">

                {/* Hospital Branding */}
                <div className="footer-about">
                    <Link to="/" className="footer-brand">
                        <img
                            src="/logo.png"
                            alt=""
                            className="footer-logo"
                        />

                        <span>{t('hospital.name')}</span>
                    </Link>

                    <p>{t('footer.description')}</p>

                    <div className="footer-brand-tagline">
                        <HeartPulse size={18} />
                        <span>{t('footer.tagline')}</span>
                    </div>
                </div>

                {/* Quick Navigation */}
                <div className="footer-links">
                    <h3>{t('footer.quickLinks')}</h3>

                    <div className="footer-link-list">
                        {navigationItems.map((item) => (
                            <Link
                                key={item.key}
                                to={item.path}
                            >
                                {t(`navigation.${item.key}`)}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Contact Information */}
                <div className="footer-contact">
                    <h3>{t('footer.contactUs')}</h3>

                    <div className="footer-contact-list">
                        <div className="footer-contact-item">
                            <UserRound size={19} />
                            <span>{t('footer.contactPerson')}</span>
                        </div>

                        <div className="footer-contact-item">
                            <MapPin size={19} />
                            <span>{t('footer.location')}</span>
                        </div>

                        <div className="footer-contact-item">
                            <Phone size={19} />
                            <span>{t('footer.phone')}</span>
                        </div>

                        <div className="footer-contact-item">
                            <Mail size={19} />
                            <span>{t('footer.email')}</span>
                        </div>
                    </div>

                    <Link
                        to="/contact"
                        className="footer-contact-link"
                    >
                        {t('footer.getInTouch')}
                    </Link>
                </div>

                {/* Social Media */}
                <div className="footer-social">
                    <h3>{t('footer.followUs')}</h3>

                    <div className="footer-social-message">
                        <Globe size={22} />
                        <p>{t('footer.socialPending')}</p>
                    </div>

                    <p className="footer-social-description">
                        {t('footer.socialDescription')}
                    </p>
                </div>

            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <div className="container footer-bottom-content">
                    <p>
                        © {new Date().getFullYear()}{' '}
                        {t('footer.copyright')}
                    </p>

                    <button
                        type="button"
                        className="footer-back-to-top"
                        onClick={handleBackToTop}
                        aria-label={t('footer.backToTop')}
                    >
                        <span>{t('footer.backToTop')}</span>
                        <ArrowUp size={17} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
