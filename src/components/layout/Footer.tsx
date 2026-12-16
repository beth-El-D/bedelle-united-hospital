
import { Link } from 'react-router-dom';
import {
    MapPin,
    Phone,
    Mail,
    Globe,
} from 'lucide-react';

import { useTranslation } from 'react-i18next';
import { navigationItems } from '../../config/navigation';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="hospital-footer">
            <div className="container footer-grid">

                <div className="footer-about">
                    <img
                        src="/logo.png"
                        alt="Bedelle United Hospital"
                        className="footer-logo"
                    />

                    <p>{t('footer.description')}</p>
                </div>

                <div className="footer-links">
                    <h3>{t('footer.quickLinks')}</h3>

                    {navigationItems.map((item) => (
                        <Link key={item.key} to={item.path}>
                            {t(`navigation.${item.key}`)}
                        </Link>
                    ))}
                </div>

                <div className="footer-contact">
                    <h3>{t('footer.contactUs')}</h3>

                    <p>
                        <MapPin size={17} />
                        {t('footer.location')}
                    </p>

                    <p>
                        <Phone size={17} />
                        Contact information to be confirmed
                    </p>

                    <p>
                        <Mail size={17} />
                        Official email to be confirmed
                    </p>
                </div>

                <div className="footer-social">
                    <h3>{t('footer.followUs')}</h3>

                    <div className="social-links">
                        <Globe size={22} />
                        <span>Official social media links coming soon</span>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>
                        © {new Date().getFullYear()} {t('footer.copyright')}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
