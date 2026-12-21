import '../styles/departments.css';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SEO from '../../../components/seo/SEO';

const departmentKeys = [
    'generalMedicine',
    'surgery',
    'pediatrics',
    'obstetrics',
    'laboratory',
    'radiology',
] as const;

type DepartmentKey = (typeof departmentKeys)[number];

const DepartmentDetailPage = () => {
    const { departmentId } = useParams<{ departmentId: string }>();
    const { t } = useTranslation();

    const isValidDepartment = departmentKeys.includes(
        departmentId as DepartmentKey,
    );

    if (!isValidDepartment) {
        return (
            <main className="department-detail-page">
                <div className="department-detail-container">
                    <h1>{t('home.departments.notFound')}</h1>
                    <Link to="/departments" className="department-back-link">
                        <ArrowLeft size={18} />
                        {t('home.departments.backToDepartments')}
                    </Link>
                </div>
            </main>
        );
    }

    const key = departmentId as DepartmentKey;
    const title = t(`home.departments.items.${key}.title`);
    const description = t(`home.departments.items.${key}.description`);
    const seoDescription = `${description} ${t('home.departments.confirmationNote')}`;
    return (
        <main className="department-detail-page">
            <SEO
                title={title}
                description={seoDescription}
            />
            <div className="department-detail-hero">
                <div className="department-detail-container">
                    <Link to="/departments" className="department-back-link">
                        <ArrowLeft size={18} />
                        {t('home.departments.backToDepartments')}
                    </Link>

                    <div className="department-detail-icon">
                        <Building2 size={34} />
                    </div>

                    <span className="department-detail-eyebrow">
                        {t('home.departments.eyebrow')}
                    </span>

                    <h1>{title}</h1>

                    <p>{description}</p>
                </div>
            </div>

            <section className="department-detail-content">
                <div className="department-detail-container">
                    <div className="department-information-card">
                        <span className="department-detail-small-label">
                            {t('home.departments.detailLabel')}
                        </span>

                        <h2>{t('home.departments.detailHeading')}</h2>

                        <p>{t('home.departments.detailDescription')}</p>

                        <p className="department-placeholder-note">
                            {t('home.departments.confirmationNote')}
                        </p>

                        <Link to="/contact" className="department-contact-link">
                            {t('home.departments.contactHospital')}
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default DepartmentDetailPage;
