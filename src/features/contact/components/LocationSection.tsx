
import { MapPin, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LocationSection = () => {
    const { t } = useTranslation();

    const mapUrl =
        'https://www.google.com/maps?q=Addis+Ababa,+Ethiopia&output=embed';

    const directionsUrl =
        'https://www.google.com/maps/search/?api=1&query=Addis+Ababa%2C%20Ethiopia';

    return (
        <section className="contact-location-section">
            <div className="contact-location-content">
                <span className="contact-section-eyebrow">
                    {t('contact.location.eyebrow')}
                </span>

                <h2>{t('contact.location.title')}</h2>

                <p>{t('contact.location.description')}</p>

                <div className="contact-location-address">
                    <MapPin size={22} />

                    <div>
                        <strong>
                            {t('contact.location.addressLabel')}
                        </strong>

                        <span>
                            {t('contact.location.demoAddress')}
                        </span>
                    </div>
                </div>

                <p className="contact-location-note">
                    {t('contact.location.note')}
                </p>

                <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-map-link"
                >
                    {t('contact.location.directions')}
                    <ExternalLink size={16} />
                </a>
            </div>

            <div className="contact-map-container">
                <iframe
                    title="Demo map of Addis Ababa, Ethiopia"
                    src={mapUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            </div>
        </section>
    );
};

export default LocationSection;
