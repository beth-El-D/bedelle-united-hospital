import DepartmentsSection from '../components/DepartmentsSection';
import HeroSection from '../components/HeroSection';
import HomeIntroduction from '../components/HomeIntroduction';
import QuickAccessSection from '../components/QuickAccessSection';
import MedicalServicesSection from '../components/MedicalServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import '../styles/home.css';
import HospitalStatisticsSection from '../components/HospitalStatisticsSection';
import NewsSection from '../../news/components/NewsSection';

const HomePage = () => {
    return (
        <main className="home-page">
            <HeroSection />
            <HomeIntroduction />
            <QuickAccessSection />
            <MedicalServicesSection />
            <DepartmentsSection />
            <WhyChooseUsSection />
            <HospitalStatisticsSection />
            <NewsSection />
        </main>
    );
};

export default HomePage;
