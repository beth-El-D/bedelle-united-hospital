
import { useTranslation } from 'react-i18next';

import SEO from '../../../components/seo/SEO';
import DepartmentsSection from '../../home/components/DepartmentsSection';

import '../../home/styles/home.css';
import '../styles/departments.css';

const DepartmentsPage = () => {
    const { t } = useTranslation();

    return (
        <main>
            <SEO
                title={t('home.departments.title')}
                description={t('home.departments.description')}
            />

            <DepartmentsSection />
        </main>
    );
};

export default DepartmentsPage;
