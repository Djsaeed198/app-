import React from 'react';

interface LoginPageProps {
  onAuthSuccess: () => void;
  onSwitchToRegister: () => void;
}

const SocialButton: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <button className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
    {icon}
    <span className="font-medium text-sm text-slate-700">{children}</span>
  </button>
);

const LoginPage: React.FC<LoginPageProps> = ({ onAuthSuccess, onSwitchToRegister }) => {
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAuthSuccess();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <SocialButton icon={<svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.519-3.487-11.187-8.264l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.012 36.49 44 30.638 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>}>
          Continue with Google
        </SocialButton>
        <SocialButton icon={<svg className="w-5 h-5" viewBox="0 0 21 21"><path fill="#f35325" d="M1 1h9v9H1z"/><path fill="#81bc06" d="M11 1h9v9h-9z"/><path fill="#05a6f0" d="M1 11h9v9H1z"/><path fill="#ffba08" d="M11 11h9v9h-9z"/></svg>}>
          Continue with Microsoft
        </SocialButton>
        <SocialButton icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-1.5c-.83 0-1 .47-1 1v2h3l-.5 3h-2.5v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>}>
          Continue with Facebook
        </SocialButton>
      </div>

      <div className="flex items-center">
        <div className="flex-grow border-t border-slate-300"></div>
        <span className="mx-4 text-xs font-medium text-slate-400">OR</span>
        <div className="flex-grow border-t border-slate-300"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">Email</label>
           <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <svg className="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
            </div>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full bg-slate-100 border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="mirzaei_austria@yahoo.de"
              defaultValue="mirzaei_austria@yahoo.de"
            />
          </div>
        </div>
        <div className="relative">
          <label htmlFor="password" className="block text-sm font-medium text-slate-600 mb-1">Password</label>
          <div className="relative">
             <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <svg className="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
             </div>
            <input
              type="password"
              id="password"
              name="password"
              required
              className="w-full bg-slate-100 border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="••••••••"
              defaultValue="••••••••"
            />
          </div>
        </div>
         <div className="flex items-center justify-between">
          <a href="#" className="text-sm font-medium text-cyan-600 hover:text-cyan-500">
            Forgot password?
          </a>
        </div>
        <button
          type="submit"
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors"
        >
          Sign in
        </button>
      </form>
      <p className="text-center text-sm text-slate-600">
        Need an account?{' '}
        <button onClick={onSwitchToRegister} className="font-semibold text-cyan-600 hover:text-cyan-500">
          Sign up
        </button>
      </p>
    </div>
  );
};

export default LoginPage;