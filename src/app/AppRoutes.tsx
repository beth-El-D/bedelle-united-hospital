import {
    BrowserRouter,
    Routes,
    Route,
} from 'react-router-dom';
import HomePage from '../features/home/pages/HomePage';
import MainLayout from '../components/layout/MainLayout';
import PagePlaceholder from '../components/common/PagePlaceholder';
import DepartmentsPage from '../features/departments/pages/DepartmentsPage';
import DepartmentDetailPage from '../features/departments/pages/DepartmentDetailPage';
import NewsPage from '../features/news/pages/NewsPage';
import NewsDetailPage from '../features/news/pages/NewsDetailPage';
import PatientInformationPage from '../features/patients/pages/PatientInformationPage';

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route
                        path="/"
                        element={<HomePage />}
                    />

                    <Route
                        path="/about"
                        element={
                            <PagePlaceholder
                                title="About Us"
                                description="Learn more about Bedelle United Hospital."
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
                        element={
                            <PagePlaceholder
                                title="Patient Information"
                                description="Important information and guidance for patients and visitors."
                            />
                        }
                    />

                    <Route
                        path="/news"
                        element={
                            <PagePlaceholder
                                title="News and Events"
                                description="Read the latest hospital news and announcements."
                            />
                        }
                    />

                    <Route
                        path="/contact"
                        element={
                            <PagePlaceholder
                                title="Contact Us"
                                description="Get in touch with Bedelle United Hospital."
                            />
                        }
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

                <Route path="/departments" element={<DepartmentsPage />} />
                <Route
                    path="/departments/:departmentId"
                    element={<DepartmentDetailPage />}
                />

                <Route path="/news" element={<NewsPage />} />
                <Route
                    path="/news/:articleId"
                    element={<NewsDetailPage />}
                />
                <Route
                    path="/patients"
                    element={<PatientInformationPage />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
