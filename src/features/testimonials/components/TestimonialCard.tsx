import { MessageSquareQuote, HeartHandshake } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface TestimonialCardProps {
    titleKey: string;
    descriptionKey: string;
}

const TestimonialCard = ({
    titleKey,
    descriptionKey,
}: TestimonialCardProps) => {
    const { t } = useTranslation();

    return (
        <article className="testimonial-card">
            <div className="testimonial-card-top">
                <div className="testimonial-quote-icon">
                    <MessageSquareQuote size={25} />
                </div>

                <span className="testimonial-demo-label">
                    {t('testimonials.demoLabel')}
                </span>
            </div>

            <h3>{t(titleKey)}</h3>

            <p className="testimonial-card-description">
                {t(descriptionKey)}
            </p>

            <div className="testimonial-card-footer">
                <div className="testimonial-avatar">
                    <HeartHandshake size={22} />
                </div>

                <div>
                    <strong>{t('testimonials.patientStories')}</strong>
                    <span>{t('testimonials.comingSoon')}</span>
                </div>
            </div>
        </article>
    );
};

export default TestimonialCard;