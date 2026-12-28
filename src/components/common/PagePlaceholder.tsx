
import { useTranslation } from 'react-i18next';
import SEO from '../seo/SEO';

interface PagePlaceholderProps {
    title: string;
    description: string;
}

const PagePlaceholder = ({
    title,
    description,
}: PagePlaceholderProps) => {
    const { t } = useTranslation();

    return (
        <section className="page-placeholder container">
            <SEO title={title} description={description} />
            <span className="section-eyebrow">
                {t('hospital.name')}
            </span>

            <h1>{title}</h1>

            <p>{description}</p>
        </section>
    );
};

export default PagePlaceholder;
