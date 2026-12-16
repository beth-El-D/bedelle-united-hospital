import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Building2,
    ClipboardList,
    MapPin,
    Stethoscope,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const DepartmentsSection = () => {
    const { t } = useTranslation();

    const departments = [
        {
            key: 'generalMedicine',
            icon: <Stethoscope size={25} />,
        },
        {
            key: 'surgery',
            icon: <Building2 size={25} />,
        },
        {
            key: 'pediatrics',
            icon: <ClipboardList size={25} />,
        },
        {
            key: 'obstetrics',
            icon: <Stethoscope size={25} />,
        },
        {
            key: 'laboratory',
            icon: <ClipboardList size={25} />,
        },
        {
            key: 'radiology',
            icon: <MapPin size={25} />,
        },
    ];

    return (
        <section className="departments-section">
            <div className="departments-container">
                <div className="departments-heading">
                    <span className="departments-eyebrow">
                        {t('home.departments.eyebrow')}
                    </span>

                    <h2 className="departments-title">
                        {t('home.departments.title')}
                    </h2>

                    <p className="departments-description">
                        {t('home.departments.description')}
                    </p>
                </div>

                <div className="departments-grid">
                    {departments.map((department, index) => (
                        <article
                            className="department-card"
                            key={department.key}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="department-icon">
                                {department.icon}
                            </div>

                            <h3>
                                {t(`home.departments.items.${department.key}.title`)}
                            </h3>

                            <p>
                                {t(`home.departments.items.${department.key}.description`)}
                            </p>

                            <Link
                                to={`/departments/${department.key}`}
                                className="department-link"
                            >
                                {t('home.departments.learnMore')}
                                <ArrowRight size={17} />
                            </Link>
                        </article>
                    ))}
                </div>

                <div className="departments-footer">
                    <Link to="/departments" className="departments-view-all">
                        {t('home.departments.viewAll')}
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default DepartmentsSection;
