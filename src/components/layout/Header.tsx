
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
    const { t } = useTranslation();

    return (
        <header className="hospital-header">
            <div className="container header-content">
                <Link to="/" className="hospital-brand">
                    <img
                        src="/logo.png"
                        alt="Bedelle United Hospital"
                        className="hospital-logo"
                    />
                </Link>

                <div className="header-right">
                    <p className="hospital-tagline">
                        {t('header.tagline')}
                    </p>

                    <LanguageSwitcher />
                </div>
            </div>
        </header>
    );
};

export default Header;
