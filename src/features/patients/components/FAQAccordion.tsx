import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { patientFaqs } from '../data/patientFaqs';

const FAQAccordion = () => {
    const { t } = useTranslation();
    const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

    return (
        <div className="patient-faq-list">
            {patientFaqs.map((questionKey) => {
                const isOpen = activeQuestion === questionKey;

                return (
                    <article
                        className={`patient-faq-item ${isOpen ? 'is-open' : ''}`}
                        key={questionKey}
                    >
                        <button
                            type="button"
                            className="patient-faq-question"
                            aria-expanded={isOpen}
                            onClick={() =>
                                setActiveQuestion(isOpen ? null : questionKey)
                            }
                        >
                            <span>
                                {t(`patients.faq.questions.${questionKey}.question`)}
                            </span>

                            <ChevronDown
                                size={20}
                                className="patient-faq-chevron"
                            />
                        </button>

                        {isOpen && (
                            <div className="patient-faq-answer">
                                {t(`patients.faq.questions.${questionKey}.answer`)}
                            </div>
                        )}
                    </article>
                );
            })}
        </div>
    );
};

export default FAQAccordion;