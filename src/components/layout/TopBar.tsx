
import { MapPin, Clock, HeartPulse } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const TopBar = () => {
    const { t } = useTranslation();

    return (
        <div className="topbar">
            <div className="container topbar-content">
                <div className="topbar-info">
                    <span>
                        <MapPin size={15} />
                        {t('topbar.location')}
                    </span>

                    <span>
                        <Clock size={15} />
                        {t('topbar.workingHours')}
                    </span>
                </div>

                <div className="topbar-emergency">
                    <HeartPulse size={16} />
                    {t('topbar.emergency')}
                </div>
            </div>
        </div>
    );
};

export default TopBar;
