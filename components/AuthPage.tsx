import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

interface AuthPageProps {
  onAuthSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="bg-slate-900 min-h-screen flex items-center justify-center p-4" dir="ltr">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center space-x-3 mb-6">
            <svg className="w-9 h-9 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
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