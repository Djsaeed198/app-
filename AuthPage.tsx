import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DiacoPayLogo from './DiacoPayLogo';

interface AuthPageProps {
  onAuthSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="bg-slate-900 min-h-screen flex items-center justify-center p-4" dir="ltr">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center space-x-3 rtl:space-x-reverse mb-6">
            <DiacoPayLogo className="w-12 h-12 text-amber-400" />
            <span className="text-3xl font-bold text-white">Diaco-Pay</span>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl p-8">
            {isLoginView ? (
                <LoginPage onAuthSuccess={onAuthSuccess} onSwitchToRegister={() => setIsLoginView(false)} />
            ) : (
                <RegisterPage onAuthSuccess={onAuthSuccess} onSwitchToLogin={() => setIsLoginView(true)} />
            )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
