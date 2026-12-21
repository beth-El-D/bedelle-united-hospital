
import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle2, AlertCircle, LoaderCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type FormStatus = 'idle' | 'success' | 'error';

const ContactForm = () => {
    const { t } = useTranslation();

    const formRef = useRef<HTMLFormElement>(null);

    const [status, setStatus] = useState<FormStatus>('idle');
    const [isSending, setIsSending] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!formRef.current || isSending) {
            return;
        }

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus('error');
            return;
        }

        setIsSending(true);
        setStatus('idle');

        try {
            await emailjs.sendForm(
                serviceId,
                templateId,
                formRef.current,
                {
                    publicKey,
                }
            );

            formRef.current.reset();
            setStatus('success');
        }
        catch (error) {
            console.error('EmailJS submission error:', error);

            if (error instanceof Error) {
                console.error('Error message:', error.message);
            }

            setStatus('error');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section className="contact-form-section" id="contact-form">
            <div className="contact-form-heading">
                <span className="contact-section-eyebrow">
                    {t('contact.form.eyebrow')}
                </span>

                <h2>{t('contact.form.title')}</h2>

                <p>{t('contact.form.description')}</p>
            </div>

            {status === 'success' && (
                <div className="contact-form-success" role="status">
                    <CheckCircle2 size={21} />
                    <span>{t('contact.form.successMessage')}</span>
                </div>
            )}

            {status === 'error' && (
                <div className="contact-form-error" role="alert">
                    <AlertCircle size={21} />
                    <span>{t('contact.form.errorMessage')}</span>
                </div>
            )}

            <form
                ref={formRef}
                className="contact-form"
                onSubmit={handleSubmit}
            >
                <div className="contact-form-grid">
                    <div className="contact-form-field">
                        <label htmlFor="contact-name">
                            {t('contact.form.name')}
                        </label>

                        <input
                            id="contact-name"
                            name="from_name"
                            type="text"
                            placeholder={t('contact.form.namePlaceholder')}
                            required
                            minLength={2}
                            maxLength={100}
                            autoComplete="name"
                        />
                    </div>

                    <div className="contact-form-field">
                        <label htmlFor="contact-email">
                            {t('contact.form.email')}
                        </label>

                        <input
                            id="contact-email"
                            name="reply_to"
                            type="email"
                            placeholder={t('contact.form.emailPlaceholder')}
                            required
                            maxLength={150}
                            autoComplete="email"
                        />
                    </div>

                    <div className="contact-form-field full-width">
                        <label htmlFor="contact-subject">
                            {t('contact.form.subject')}
                        </label>

                        <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            placeholder={t('contact.form.subjectPlaceholder')}
                            required
                            maxLength={150}
                        />
                    </div>

                    <div className="contact-form-field full-width">
                        <label htmlFor="contact-message">
                            {t('contact.form.message')}
                        </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            rows={6}
                            placeholder={t('contact.form.messagePlaceholder')}
                            required
                            minLength={10}
                            maxLength={2000}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="contact-submit-button"
                    disabled={isSending}
                >
                    {isSending ? (
                        <>
                            {t('contact.form.sending')}
                            <LoaderCircle size={17} className="contact-spinner" />
                        </>
                    ) : (
                        <>
                            {t('contact.form.submit')}
                            <Send size={17} />
                        </>
                    )}
                </button>

                <p className="contact-form-disclaimer">
                    {t('contact.form.disclaimer')}
                </p>
            </form>
        </section>
    );
};

export default ContactForm;
