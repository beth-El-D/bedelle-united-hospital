
import { Outlet } from 'react-router-dom';

import TopBar from './TopBar';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';

const MainLayout = () => {
    return (
        <div className="app-layout">
            <TopBar />

            <Header />

            <Navbar />

            <main className="main-content">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;
