import { ArrowRight, HeartHandshake } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { testimonialsData } from '../data/testimonialsData';
import TestimonialCard from './TestimonialCard';

import '../styles/testimonials.css';

const TestimonialsSection = () => {
    const { t } = useTranslation();

    return (
        <section className="testimonials-section">
            <div className="testimonials-container">
                <div className="testimonials-heading">
                    <div className="testimonials-heading-content">
                        <span className="testimonials-eyebrow">
                            <HeartHandshake size={17} />
                            {t('testimonials.eyebrow')}
                        </span>

                        <h2>{t('testimonials.title')}</h2>

                        <p>{t('testimonials.description')}</p>
                    </div>

                    <Link
                        to="/contact"
                        className="testimonials-contact-link"
                    >
                        {t('testimonials.contactButton')}
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="testimonials-grid">
                    {testimonialsData.map((testimonial) => (
                        <TestimonialCard
                            key={testimonial.id}
                            titleKey={testimonial.titleKey}
                            descriptionKey={testimonial.descriptionKey}
                        />
                    ))}
                </div>

                <div className="testimonials-notice">
                    <HeartHandshake size={21} />

                    <p>{t('testimonials.notice')}</p>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;