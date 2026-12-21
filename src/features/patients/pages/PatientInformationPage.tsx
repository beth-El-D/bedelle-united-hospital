import { useTranslation } from 'react-i18next';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PatientResourceCard from '../components/PatientResourceCard';
import FAQAccordion from '../components/FAQAccordion';
import { patientResources } from '../data/patientResources';
import '../styles/patients.css';
import SEO from '../../../components/seo/SEO';

const PatientInformationPage = () => {
    const { t } = useTranslation();

    const scrollToSection = (sectionId: string) => {
        document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <main className="patients-page">
            <SEO
                title={t('patients.hero.title')}
                description={t('patients.hero.description')}
            />
            <section className="patients-hero">
                <div className="patients-hero-overlay" />

                <div className="patients-hero-content">
                    <span className="patients-eyebrow">
                        {t('patients.hero.eyebrow')}
                    </span>

                    <h1>{t('patients.hero.title')}</h1>

                    <p>{t('patients.hero.description')}</p>

                    <button
                        type="button"
                        className="patients-hero-button"
                        onClick={() => scrollToSection('patient-resources')}
                    >
                        {t('patients.hero.button')}
                        <ArrowRight size={18} />
                    </button>
                </div>
            </section>

            <section className="patients-intro section-container">
                <span className="patients-section-label">
                    {t('patients.intro.eyebrow')}
                </span>

                <h2>{t('patients.intro.title')}</h2>

                <p>{t('patients.intro.description')}</p>
            </section>

            <section
                className="patients-resources section-container"
                id="patient-resources"
            >
                <div className="patients-section-heading">
                    <div>
                        <span className="patients-section-label">
                            {t('patients.resources.eyebrow')}
                        </span>

                        <h2>{t('patients.resources.title')}</h2>

                        <p>{t('patients.resources.description')}</p>
                    </div>
                </div>

                <div className="patients-resource-grid">
                    {patientResources.map((resource) => (
                        <PatientResourceCard
                            key={resource.id}
                            icon={resource.icon}
                            title={t(
                                `patients.resources.items.${resource.translationKey}.title`,
                            )}
                            description={t(
                                `patients.resources.items.${resource.translationKey}.description`,
                            )}
                            onClick={() => scrollToSection(resource.id)}
                        />
                    ))}
                </div>
            </section>

            <section
                className="patient-information-section section-container"
                id="visits"
            >
                <div className="patient-information-number">01</div>

                <div className="patient-information-content">
                    <span className="patients-section-label">
                        {t('patients.visits.eyebrow')}
                    </span>

                    <h2>{t('patients.visits.title')}</h2>

                    <p>{t('patients.visits.description')}</p>

                    <ul>
                        {(t('patients.visits.points', {
                            returnObjects: true,
                        }) as string[]).map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section
                className="patient-information-section patient-information-alt section-container"
                id="admission"
            >
                <div className="patient-information-number">02</div>

                <div className="patient-information-content">
                    <span className="patients-section-label">
                        {t('patients.admission.eyebrow')}
                    </span>

                    <h2>{t('patients.admission.title')}</h2>

                    <p>{t('patients.admission.description')}</p>

                    <div className="patient-info-highlight">
                        {t('patients.admission.note')}
                    </div>
                </div>
            </section>

            <section
                className="patient-information-section section-container"
                id="rights"
            >
                <div className="patient-information-number">03</div>

                <div className="patient-information-content">
                    <span className="patients-section-label">
                        {t('patients.rights.eyebrow')}
                    </span>

                    <h2>{t('patients.rights.title')}</h2>

                    <p>{t('patients.rights.description')}</p>

                    <div className="patient-rights-grid">
                        {(t('patients.rights.items', {
                            returnObjects: true,
                        }) as string[]).map((item, index) => (
                            <div className="patient-right-card" key={index}>
                                <ShieldCheck size={20} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section
                className="patients-faq-section section-container"
                id="faqs"
            >
                <div className="patients-faq-heading">
                    <span className="patients-section-label">
                        {t('patients.faq.eyebrow')}
                    </span>

                    <h2>{t('patients.faq.title')}</h2>

                    <p>{t('patients.faq.description')}</p>
                </div>

                <FAQAccordion />
            </section>

            <section className="patients-preview-note section-container">
                <ShieldCheck size={22} />

                <p>{t('patients.previewNote')}</p>
            </section>
        </main>
    );
};

export default PatientInformationPage;