import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import ErrorBoundary from './components/ErrorBoundary';
import WelcomeScreen from './components/WelcomeScreen';
import LoadingSpinner from './components/LoadingSpinner';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transfer from './pages/Transfer';
import Bills from './pages/Bills';
import QuickRecharge from './pages/QuickRecharge';
import History from './pages/History';
import Profile from './pages/Profile';
import PaymentMethods from './pages/PaymentMethods';
import AllServices from './pages/AllServices';
import Settings from './pages/Settings';

const AppContent = () => {
  const [showWelcome, setShowWelcome] = React.useState(() => {
    return !localStorage.getItem('welcome-completed');
  });
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);


  if (isLoading) {
    return <LoadingSpinner fullScreen text={showWelcome ? 'جاري التحضير...' : 'جاري التحميل...'} />;
  }

  if (showWelcome) {
    return <WelcomeScreen onComplete={() => setShowWelcome(false)} />;
  }

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="transfer" element={<Transfer />} />
            <Route path="bills" element={<Bills />} />
            <Route path="quick-recharge" element={<QuickRecharge />} />
            <Route path="history" element={<History />} />
            <Route path="profile" element={<Profile />} />
            <Route path="payment-methods" element={<PaymentMethods />} />
            <Route path="all-services" element={<AllServices />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;