
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Layout from './components/Layout';
import DashboardPage from './components/DashboardPage';
import WalletPage from './components/pages/WalletPage';
import GiftCardsPage from './components/pages/GiftCardsPage';
import TransactionsPage from './components/pages/TransactionsPage';
import ESimsPage from './components/pages/ESimsPage';
import VirtualNumbersPage from './components/pages/VirtualNumbersPage';
import GameCardsPage from './components/pages/GameCardsPage';
import VPNPage from './components/pages/VPNPage';
import SupportPage from './components/pages/SupportPage';
import AdminSupportPage from './components/pages/AdminSupportPage';
import ProfilePage from './components/pages/ProfilePage';
import ReferralPage from './components/pages/ReferralPage';
import SecurityPage from './components/pages/SecurityPage';
import GamificationPage from './components/pages/GamificationPage';
import NotificationsPage from './components/pages/NotificationsPage';
import AnalyticsPage from './components/pages/AnalyticsPage';
import PlaceholderPage from './components/pages/PlaceholderPage';
import PaymentLinksPage from './components/pages/PaymentLinksPage';

export type Page = 
  | 'Dashboard' | 'Wallet' | 'Transactions' | 'GiftCards' | 'ESims' | 'VirtualNumbers'
  | 'GameCards' | 'VPN' | 'Support' | 'AdminSupport' | 'Profile' | 'Referrals'
  | 'Security' | 'Gamification' | 'Notifications' | 'Analytics' | 'PaymentLinks';
  
export type Currency = 'USD' | 'EUR' | 'IRR';

const initialExchangeRates = {
    USD: { EUR: 0.92, IRR: 50000 },
    EUR: { USD: 1.08, IRR: 54350 },
    // FIX: Corrected typo from IRR to EUR to match WalletPageProps type
    IRR: { USD: 0.00002, EUR: 0.000018 },
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<'landing' | 'auth' | 'dashboard'>('landing');
  const [activePage, setActivePage] = useState<Page>('Dashboard');
  const [displayCurrency, setDisplayCurrency] = useState<Currency>('IRR');
  const [exchangeRates, setExchangeRates] = useState(initialExchangeRates);

  useEffect(() => {
    const interval = setInterval(() => {
      setExchangeRates(prevRates => {
        const newUSDtoIRR = prevRates.USD.IRR + (Math.random() - 0.5) * 50;
        const newEURtoIRR = prevRates.EUR.IRR + (Math.random() - 0.5) * 50;
        return {
          ...prevRates,
          USD: { ...prevRates.USD, IRR: newUSDtoIRR },
          EUR: { ...prevRates.EUR, IRR: newEURtoIRR },
        };
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const convertCurrency = (amount: number, from: string, to: Currency): number => {
    const upperFrom = from.toUpperCase() as Currency;
    if (upperFrom === to || !exchangeRates[upperFrom] || !exchangeRates[upperFrom][to as keyof typeof exchangeRates[typeof upperFrom]]) {
        return amount;
    }
    const conversionRate = exchangeRates[upperFrom][to as keyof typeof exchangeRates[typeof upperFrom]];
    return amount * conversionRate;
  };

  const handleStart = () => {
    setAppState('auth');
  };

  const handleAuthSuccess = () => {
    setAppState('dashboard');
    setActivePage('Dashboard');
  };

  const handleLogout = () => {
    setAppState('landing');
  };

  const renderContent = () => {
    const commonProps = {
        displayCurrency,
        setDisplayCurrency,
        convertCurrency,
        exchangeRates
    };
      
    switch (activePage) {
      case 'Dashboard':
        return <DashboardPage />;
      case 'Wallet':
        return <WalletPage {...commonProps} />;
      case 'GiftCards':
        return <GiftCardsPage />;
      case 'Transactions':
        return <TransactionsPage {...commonProps} />;
      case 'ESims':
        return <ESimsPage />;
      case 'VirtualNumbers':
        return <VirtualNumbersPage />;
      case 'GameCards':
        return <GameCardsPage />;
      case 'VPN':
        return <VPNPage />;
      case 'Support':
        return <SupportPage />;
      case 'AdminSupport':
        return <AdminSupportPage />;
      case 'Profile':
        return <ProfilePage />;
      case 'Referrals':
          return <ReferralPage />;
      case 'Security':
          return <SecurityPage />;
      case 'Gamification':
          return <GamificationPage />;
      case 'Notifications':
          return <NotificationsPage />;
      case 'Analytics':
          return <AnalyticsPage />;
      case 'PaymentLinks':
          return <PaymentLinksPage {...commonProps} />;
      default:
        return <PlaceholderPage title={activePage} />;
    }
  };

  if (appState === 'landing') {
    return <LandingPage onStart={handleStart} />;
  }

  if (appState === 'auth') {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <Layout activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout}>
      {renderContent()}
    </Layout>
  );
};

export default App;