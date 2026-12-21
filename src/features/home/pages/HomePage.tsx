
import DepartmentsSection from '../components/DepartmentsSection';
import HeroSection from '../components/HeroSection';
import HomeIntroduction from '../components/HomeIntroduction';
import QuickAccessSection from '../components/QuickAccessSection';
import MedicalServicesSection from '../components/MedicalServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import HospitalStatisticsSection from '../components/HospitalStatisticsSection';
import NewsSection from '../../news/components/NewsSection';
import TestimonialsSection from '../../testimonials/components/TestimonialsSection';
import SEO from '../../../components/seo/SEO';
import { useTranslation } from 'react-i18next';

import '../styles/home.css';

const HomePage = () => {
    const { t } = useTranslation();

    return (
        <main className="home-page">
            <SEO
                title={t('home.hero.title')}
                description={t('home.hero.description')}
            />

            <HeroSection />
            <HomeIntroduction />
            <QuickAccessSection />
            <MedicalServicesSection />
            <DepartmentsSection />
            <WhyChooseUsSection />
            <HospitalStatisticsSection />
            <TestimonialsSection />
            <NewsSection />
        </main>
    );
};

export default HomePage;
