
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { navigationItems } from '../../config/navigation';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { t } = useTranslation();

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="main-navbar">
            <div className="container navbar-content">
                <Link
                    to="/"
                    className="mobile-brand"
                    onClick={closeMenu}
                >
                    Bedelle United Hospital
                </Link>

                <button
                    className="mobile-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

                <div
                    className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}
                >
                    {navigationItems.map((item) => (
                        <NavLink
                            key={item.key}
                            to={item.path}
                            end={item.path === '/'}
                            onClick={closeMenu}
                            className={({ isActive }) =>
                                isActive ? 'nav-link active' : 'nav-link'
                            }
                        >
                            {t(`navigation.${item.key}`)}
                        </NavLink>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
