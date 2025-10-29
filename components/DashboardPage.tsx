import React from 'react';

// --- Helper UI Components ---
const Card: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`glass-card border-none shadow-xl ${className}`}>{children}</div>
);
const CardHeader: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`pb-3 p-6 ${className}`}>{children}</div>
);
const CardTitle: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <h3 className={`text-sm font-medium text-gray-600 flex items-center gap-2 ${className}`}>{children}</h3>
);
const CardContent: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

// --- Icon Components ---
const Icon: React.FC<{ d: string; className?: string; }> = ({ d, className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const Wallet: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />;
const Gift: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 12v10H4V12M2 7h20v5H2zM12 22V7" />;
const Smartphone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M5 2h14a2 2 0 012 2v16a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2zM12 18h.01" />;
const Phone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />;
const Gamepad2: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M6 11h4m-2-2v4m4-2h4m-2-2v4m5.24-4.74C18.32 8.84 16.41 8 14 8s-4.32.84-5.24 2.26C8.84 10.84 8 12.59 8 14s.84 3.16 2.26 4.74C10.84 19.16 12.59 20 14 20s3.16-.84 4.74-2.26C19.16 16.16 20 14.41 20 12s-.84-3.16-2.26-4.74z" />;
const Shield: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const ArrowLeft: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M19 12H5m7 7-7-7 7-7" />;
const Sparkles: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 3L9.9 7.8 5 9.9 9.9 12 12 16.8 14.1 12 19 9.9 14.1 7.8 12 3zM5 3v4M19 17v4M3 5h4M17 19h4" />;
const Award: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 8V4m0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m0 0v4m0 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m-4-6h8m-4 8h.01" />;
const DollarSign: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />;
const Euro: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M4 10h12M4 14h12M18 6a4 4 0 00-4-4h-4a4 4 0 000 8h4a4 4 0 010 8h-4a4 4 0 01-4-4" />;
const Activity: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M22 12h-4l-3 9L9 3l-3 9H2" />;
const Users: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 3a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87" />;
const Trophy: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 8V4m0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m0 0v4m0 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m-4-6h8m-4 8h.01" />;
const Flame: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-14h2v6h-2zm0 8h2v2h-2z" />;


const DashboardPage = () => {
    // Mock data to replace API calls
    const user = { full_name: 'دیاکو' };
    const wallet = { balance_usd: 1250.75, balance_eur: 850.50, balance_irr: 50000000, total_points: 1250 };
    const recentTransactions = [
        { id: 1, description: 'خرید گیفت کارت گوگل پلی', type: 'purchase', amount: 50, currency: 'USD', created_date: new Date().toISOString() },
        { id: 2, description: 'پاداش دعوت از دوستان', type: 'reward', amount: 20, currency: 'USD', created_date: new Date().toISOString() },
        { id: 3, description: 'شارژ کیف پول', type: 'deposit', amount: 100, currency: 'EUR', created_date: new Date().toISOString() },
    ];
    const missions = [
        { id: 1, title: 'اولین خرید', description: 'اولین خرید خود را با موفقیت انجام دهید', reward_points: 100 },
        { id: 2, title: 'دعوت از یک دوست', description: 'یک دوست را با کد خود دعوت کنید', reward_points: 200 },
    ];
    const streak = { current_streak: 14 };
    const achievements = [{id:1}, {id:2}, {id:3}, {id:4}, {id:5}];

    const quickServices = [
        { icon: Gift, title: "کارت هدیه", desc: "Amazon، iTunes و...", url: "GiftCards", color: "from-pink-500 to-rose-500" },
        { icon: Smartphone, title: "eSIM", desc: "اینترنت جهانی", url: "ESims", color: "from-blue-500 to-cyan-500" },
        { icon: Phone, title: "شماره مجازی", desc: "SMS و تماس", url: "VirtualNumbers", color: "from-purple-500 to-indigo-500" },
        { icon: Gamepad2, title: "کارت بازی", desc: "Steam، PS و...", url: "GameCards", color: "from-green-500 to-emerald-500" },
        { icon: Shield, title: "VPN", desc: "اتصال امن", url: "VPN", color: "from-orange-500 to-amber-500" },
    ];

    const level = Math.floor((wallet?.total_points || 0) / 100) + 1;

    return (
        <div className="min-h-screen bg-transparent p-0 sm:p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Welcome Section */}
                <div className="glass-card rounded-3xl p-6 sm:p-8 border-none shadow-xl">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold mb-2 gradient-text">
                                سلام {user?.full_name || 'کاربر'} عزیز! 👋
                            </h1>
                            <p className="text-gray-600 text-lg">خوش آمدید به داشبورد دیاکو پی</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl px-6 py-3 flex items-center gap-2 glow-effect cursor-pointer hover:scale-105 transition-transform">
                                <Trophy className="w-6 h-6 text-white" />
                                <div className="text-right">
                                    <p className="text-xs text-white/80">سطح</p>
                                    <p className="text-xl font-bold text-white">{level}</p>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl px-6 py-3 flex items-center gap-2 glow-effect cursor-pointer hover:scale-105 transition-transform">
                                <Award className="w-6 h-6 text-white" />
                                <div className="text-right">
                                    <p className="text-xs text-white/80">امتیاز</p>
                                    <p className="text-xl font-bold text-white">{wallet?.total_points || 0}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Gamification Quick Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                                <Flame className="w-5 h-5 text-orange-500" />
                                <p className="text-2xl font-bold text-gray-800">{streak?.current_streak || 0}</p>
                            </div>
                            <p className="text-sm text-gray-600">روز استریک</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                                <Trophy className="w-5 h-5 text-yellow-500" />
                                <p className="text-2xl font-bold text-gray-800">{achievements.length}</p>
                            </div>
                            <p className="text-sm text-gray-600">دستاورد</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                                <Users className="w-5 h-5 text-blue-500" />
                                <p className="text-2xl font-bold text-gray-800">0</p>
                            </div>
                            <p className="text-sm text-gray-600">دعوت‌ها</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                                <Activity className="w-5 h-5 text-green-500" />
                                <p className="text-2xl font-bold text-gray-800">{recentTransactions.length}</p>
                            </div>
                            <p className="text-sm text-gray-600">تراکنش</p>
                        </div>
                    </div>
                </div>

                {/* Wallet Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="hover:shadow-2xl transition-all duration-300 group">
                        <CardHeader>
                            <CardTitle><DollarSign />موجودی دلار</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold text-gray-800 mb-2">
                                ${(wallet?.balance_usd || 0).toFixed(2)}
                            </p>
                            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer">
                                مدیریت کیف پول <ArrowLeft className="w-3 h-3" />
                            </button>
                        </CardContent>
                    </Card>
                    <Card className="hover:shadow-2xl transition-all duration-300">
                        <CardHeader>
                            <CardTitle><Euro />موجودی یورو</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold text-gray-800 mb-2">
                                €{(wallet?.balance_eur || 0).toFixed(2)}
                            </p>
                            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer">
                                مدیریت کیف پول <ArrowLeft className="w-3 h-3" />
                            </button>
                        </CardContent>
                    </Card>
                    <Card className="hover:shadow-2xl transition-all duration-300">
                        <CardHeader>
                           <CardTitle><Wallet />موجودی تومان</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold text-gray-800 mb-2">
                                {(wallet?.balance_irr || 0).toLocaleString('fa-IR')} ﷼
                            </p>
                            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer">
                                مدیریت کیف پول <ArrowLeft className="w-3 h-3" />
                            </button>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Services */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                        <Sparkles className="w-6 h-6 text-blue-600" />
                        خدمات سریع
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {quickServices.map((service, index) => (
                            <button key={index} className="w-full text-right">
                                <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                                    <CardContent className="p-6 text-center">
                                        <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 glow-effect`}>
                                            <service.icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="font-bold text-gray-800 mb-1">{service.title}</h3>
                                        <p className="text-xs text-gray-600">{service.desc}</p>
                                    </CardContent>
                                </Card>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Transactions */}
                    <Card>
                        <CardHeader>
                            <CardTitle><Activity className="w-5 h-5 text-blue-600" />آخرین تراکنش‌ها</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {recentTransactions.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <Activity className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p>هنوز تراکنشی ندارید</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {recentTransactions.map((transaction) => (
                                        <div key={transaction.id} className="flex items-center justify-between p-4 rounded-xl bg-white/50 hover:bg-white/80 transition-colors">
                                            <div>
                                                <p className="font-medium text-gray-800">{transaction.description || transaction.type}</p>
                                                <p className="text-sm text-gray-500">{new Date(transaction.created_date).toLocaleDateString('fa-IR')}</p>
                                            </div>
                                            <p className={`font-bold ${transaction.type === 'deposit' || transaction.type === 'reward' ? 'text-green-600' : 'text-red-600'}`}>
                                                {transaction.type === 'deposit' || transaction.type === 'reward' ? '+' : '-'}
                                                {transaction.amount} {transaction.currency}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <button className="w-full text-center mt-4 text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center gap-1">
                                مشاهده همه <ArrowLeft className="w-4 h-4" />
                            </button>
                        </CardContent>
                    </Card>

                    {/* Missions */}
                    <Card>
                        <CardHeader>
                            <CardTitle><Award className="w-5 h-5 text-yellow-600" />مأموریت‌ها</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {missions.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p>مأموریتی موجود نیست</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {missions.slice(0, 3).map((mission) => (
                                        <div key={mission.id} className="p-4 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h4 className="font-bold text-gray-800 mb-1">{mission.title}</h4>
                                                    <p className="text-sm text-gray-600 mb-2">{mission.description}</p>
                                                </div>
                                                <div className="bg-yellow-400 rounded-full px-3 py-1 text-sm font-bold text-white whitespace-nowrap">
                                                    {mission.reward_points} امتیاز
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;
