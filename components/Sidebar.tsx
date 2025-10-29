import React from 'react';
import { Page } from '../App';
import DiacoPayLogo from './DiacoPayLogo';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  activePage: Page;
  setActivePage: (page: Page) => void;
  onLogout: () => void;
}

const NavLink: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
  notificationCount?: number;
}> = ({ icon, label, isActive, onClick, notificationCount }) => {
  return (
    <button
      onClick={onClick}
      className={`relative w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-colors duration-200 text-sm mb-1 ${
        isActive
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg'
          : 'text-slate-500 hover:bg-slate-700/50 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
      {notificationCount && notificationCount > 0 && (
         <span className="absolute top-1 left-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {notificationCount}
         </span>
      )}
    </button>
  );
};

const NavHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="px-4 pt-4 pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">{children}</h3>
);

const Icon: React.FC<{ d: string; className?: string; }> = ({ d, className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d={d}></path>
    </svg>
);

// --- Icon Definitions ---
const LayoutDashboard: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />;
const Wallet: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />;
const History: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M4 6h16M4 10h16M4 14h16M4 18h16" />;
const Gift: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3" />;
const Smartphone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M5 2h14a2 2 0 012 2v16a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2zM12 18h.01" />;
const Phone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />;
const Gamepad2: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0 1.172 1.953 1.172 5.119 0 7.072zM12 12h.01" />;
const Shield: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />;
const Users: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />;
const Trophy: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6a2 2 0 100-4 2 2 0 000 4zm0 14a2 2 0 100-4 2 2 0 000 4zm6-8a2 2 0 100-4 2 2 0 000 4zm-12 0a2 2 0 100-4 2 2 0 000 4z"/>;
const MessageSquare: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V10a2 2 0 012-2h8z" />;
const Bell: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />;
const Lock: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944A12.02 12.02 0 0012 22c4.636 0 8.59-2.636 10.32-6.32a11.955 11.955 0 01-2.702-3.642z" />;
const Settings: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM12 15a3 3 0 100-6 3 3 0 000 6z" />;
const BarChart3: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 20V10M18 20V4M6 20v-4" />;
const UserIcon: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8z" />;
const LogOut: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />;
const Close: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M6 18L18 6M6 6l12 12" />;
const LinkIcon: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.72" />;


const mainNav: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'Dashboard', label: 'داشبورد', icon: <LayoutDashboard /> },
    { page: 'Wallet', label: 'کیف پول', icon: <Wallet /> },
    { page: 'Transactions', label: 'تراکنش‌ها', icon: <History /> },
    { page: 'PaymentLinks', label: 'لینک‌های پرداخت', icon: <LinkIcon /> },
];
const servicesNav: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'GiftCards', label: 'کارت هدیه', icon: <Gift /> },
    { page: 'ESims', label: 'eSIM', icon: <Smartphone /> },
    { page: 'VirtualNumbers', label: 'شماره مجازی', icon: <Phone /> },
    { page: 'GameCards', label: 'کارت بازی', icon: <Gamepad2 /> },
    { page: 'VPN', label: 'VPN', icon: <Shield /> },
];
const rewardsNav: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'Referrals', label: 'دعوت از دوستان', icon: <Users /> },
    { page: 'Gamification', label: 'دستاوردها', icon: <Trophy /> },
];
const accountNav: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'Support', label: 'پشتیبانی', icon: <MessageSquare /> },
    { page: 'Notifications', label: 'اعلان‌ها', icon: <Bell /> },
    { page: 'Security', label: 'امنیت', icon: <Lock /> },
];
const adminNav: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'AdminSupport', label: 'مدیریت پشتیبانی', icon: <Settings /> },
    { page: 'Analytics', label: 'داشبورد تحلیلی', icon: <BarChart3 /> },
];


const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, activePage, setActivePage, onLogout }) => {
  // Mock admin role & notification count
  const isAdmin = true;
  const unreadCount = 3;

  const handleNavClick = (page: Page) => {
    setActivePage(page);
    if (window.innerWidth < 1024) { // Close sidebar on mobile after navigation
      setIsOpen(false); 
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/60 z-20 lg:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-64 bg-slate-800 text-white p-4 z-30 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'
        } lg:rtl:translate-x-0`}
      >
        <div className="flex items-center justify-between lg:justify-center mb-8 h-16">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <DiacoPayLogo className="w-10 h-10 text-amber-400" />
                <span className="text-xl font-bold">دیاکو پی</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
                <Close className="w-6 h-6"/>
            </button>
        </div>
        
        <nav className="flex flex-col h-[calc(100%-80px)]">
          <div className="flex-grow space-y-1 overflow-y-auto pr-2">
            <NavHeader>منوی اصلی</NavHeader>
            {mainNav.map((item) => (
              <NavLink key={item.page} label={item.label} icon={item.icon} isActive={activePage === item.page} onClick={() => handleNavClick(item.page)} />
            ))}
            
            <NavHeader>خدمات</NavHeader>
            {servicesNav.map((item) => (
              <NavLink key={item.page} label={item.label} icon={item.icon} isActive={activePage === item.page} onClick={() => handleNavClick(item.page)} />
            ))}
            
            <NavHeader>پاداش و دستاوردها</NavHeader>
            {rewardsNav.map((item) => (
              <NavLink key={item.page} label={item.label} icon={item.icon} isActive={activePage === item.page} onClick={() => handleNavClick(item.page)} />
            ))}

            <NavHeader>حساب کاربری</NavHeader>
            {accountNav.map((item) => (
              <NavLink 
                key={item.page} 
                label={item.label} 
                icon={item.icon} 
                isActive={activePage === item.page} 
                onClick={() => handleNavClick(item.page)}
                notificationCount={item.page === 'Notifications' ? unreadCount : 0}
              />
            ))}

            {isAdmin && (
                <>
                    <NavHeader>مدیریت</NavHeader>
                    {adminNav.map((item) => (
                      <NavLink key={item.page} label={item.label} icon={item.icon} isActive={activePage === item.page} onClick={() => handleNavClick(item.page)} />
                    ))}
                </>
            )}

          </div>

          <div className="mt-auto pt-4 border-t border-slate-700">
             <button onClick={() => handleNavClick('Profile')} className="w-full flex items-center space-x-3 rtl:space-x-reverse p-3 rounded-xl transition-colors duration-200 text-slate-300 hover:bg-slate-700/50 hover:text-white">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <UserIcon />
                </div>
                <div className="text-right flex-1 min-w-0">
                    <p className="font-semibold text-sm text-white truncate">Diaco دیاکو</p>
                    <p className="text-xs text-slate-400 truncate">iranianaustria@gmail.com</p>
                </div>
            </button>
            <button onClick={onLogout} className="w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-lg transition-colors duration-200 text-slate-400 hover:bg-red-500/20 hover:text-red-400 mt-2">
                <LogOut />
                <span>خروج</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;