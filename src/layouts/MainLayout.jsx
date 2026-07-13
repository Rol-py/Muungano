import { Outlet } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar.jsx';
import Footer from '../components/footer/Footer.jsx';
import BackToTop from '../components/common/BackToTop.jsx';
import ChatWidget from '../components/chatbot/ChatWidget.jsx';
import NotificationStack from '../components/notifications/NotificationStack.jsx';
import { usePageViewTracking } from '../hooks/usePageViewTracking.js';
import { appConfig } from '../config/app.config.js';

export default function MainLayout() {
  usePageViewTracking();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Ruka hadi maudhui makuu
      </a>
      <Navbar />
      <NotificationStack />
      <div id="main-content">
        <Outlet />
      </div>
      <Footer />
      <BackToTop />
      {appConfig.features.aiAssistant && <ChatWidget />}
    </>
  );
}
