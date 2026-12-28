import {
    BrowserRouter,
    Routes,
    Route,
} from 'react-router-dom';

import HomePage from '../features/home/pages/HomePage';
import MainLayout from '../components/layout/MainLayout';
import PagePlaceholder from '../components/common/PagePlaceholder';
import ContactPage from '../features/contact/pages/ContactPage';
import DepartmentsPage from '../features/departments/pages/DepartmentsPage';
import DepartmentDetailPage from '../features/departments/pages/DepartmentDetailPage';

import NewsPage from '../features/news/pages/NewsPage';
import NewsDetailPage from '../features/news/pages/NewsDetailPage';

import PatientInformationPage from '../features/patients/pages/PatientInformationPage';
import { useTranslation } from 'react-i18next';

const AppRoutes = () => {
    const { t } = useTranslation();

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />

                    <Route
                        path="/about"
                        element={
                            <PagePlaceholder
                                title="About Us"
                                description={`${t('hospital.aboutDescription')} ${t('hospital.name')}.`}
                            />
                        }
                    />

                    <Route
                        path="/services"
                        element={
                            <PagePlaceholder
                                title="Our Services"
                                description="Discover our healthcare services and medical departments."
                            />
                        }
                    />

                    <Route
                        path="/doctors"
                        element={
                            <PagePlaceholder
                                title="Our Doctors"
                                description="Meet our healthcare professionals."
                            />
                        }
                    />

                    <Route
                        path="/patients"
                        element={<PatientInformationPage />}
                    />

                    <Route
                        path="/news"
                        element={<NewsPage />}
                    />

                    <Route
                        path="/contact"
                        element={<ContactPage />}
                    />

                    <Route
                        path="*"
                        element={
                            <PagePlaceholder
                                title="404 - Page Not Found"
                                description="The page you are looking for could not be found."
                            />
                        }
                    />
                </Route>

                <Route
                    path="/departments"
                    element={<DepartmentsPage />}
                />

                <Route
                    path="/departments/:departmentId"
                    element={<DepartmentDetailPage />}
                />

                <Route
                    path="/news/:articleId"
                    element={<NewsDetailPage />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
