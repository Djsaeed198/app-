import React from "react";

// --- Helper UI Components ---
const Card: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`glass-card border-none shadow-xl ${className}`}>{children}</div>
);
const CardHeader: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-6 pb-0 ${className}`}>{children}</div>
);
const CardTitle: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <h3 className={`font-bold text-gray-800 ${className}`}>{children}</h3>
);
const CardContent: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-6 ${className}`}>{children}</div>
);
const Badge: React.FC<{ children: React.ReactNode; className?: string; variant?: string; }> = ({ children, className, variant }) => (
  <span className={`px-2 py-1 text-xs font-medium rounded-full ${variant === 'outline' ? 'bg-transparent border border-gray-300' : ''} ${className}`}>{children}</span>
);
const Progress: React.FC<{ value: number, className?: string; }> = ({ value, className }) => (
    <div className={`w-full bg-gray-200 rounded-full h-3 ${className}`}>
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full" style={{ width: `${value}%` }}></div>
    </div>
);

// --- Icon Components ---
const Icon: React.FC<{d: string; className?: string;}> = ({ d, className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const Trophy: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 8V4m0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m0 0v4m0 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m-4-6h8m-4 8h.01" />;
const Award: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6a2 2 0 100-4 2 2 0 000 4zm0 14a2 2 0 100-4 2 2 0 000 4zm6-8a2 2 0 100-4 2 2 0 000 4zm-12 0a2 2 0 100-4 2 2 0 000 4z" />;
const Flame: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17.66 17.66A10 10 0 1112 2a10 10 0 015.66 15.66zM12 18a6 6 0 100-12 6 6 0 000 12z" />;
const Star: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />;
const Crown: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 6L2 12l10 6 10-6-10-6zM2 12l10 6 10-6" />;
const Zap: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M13 2L3 14h9l-1 8 11-10h-9L13 2z" />;


const GamificationPage = () => {
    // Mock data
    const wallet = { total_points: 1250 };
    const streak = { current_streak: 14 };
    const transactions = { length: 42 };
    const achievements = [{ achievement_type: "first_purchase" }, { achievement_type: "streak_champion" }];

    const calculateLevel = (points: number) => Math.floor(points / 100) + 1;
    const level = calculateLevel(wallet.total_points);
    const nextLevelPoints = level * 100;
    const currentLevelPoints = (level - 1) * 100;
    const progressToNextLevel = (wallet.total_points - currentLevelPoints) / (nextLevelPoints - currentLevelPoints) * 100;

    const allAchievements = [
        { type: "first_purchase", title: "خرید اول", description: "اولین خرید خود را انجام دهید", icon: "🎁", rarity: "common", points: 50 },
        { type: "big_spender", title: "خریدار بزرگ", description: "بیش از $100 خرید کنید", icon: "💰", rarity: "rare", points: 100 },
        { type: "loyal_user", title: "کاربر وفادار", description: "30 روز متوالی فعال باشید", icon: "⭐", rarity: "epic", points: 200 },
        { type: "referral_master", title: "استاد دعوت", description: "5 نفر را دعوت کنید", icon: "👥", rarity: "rare", points: 150 },
        { type: "streak_champion", title: "قهرمان استریک", description: "10 روز متوالی ورود", icon: "🔥", rarity: "epic", points: 200 },
        { type: "early_adopter", title: "کاربر اولیه", description: "در ماه اول عضو شوید", icon: "🚀", rarity: "legendary", points: 300 },
        { type: "service_explorer", title: "کاشف خدمات", description: "از 5 سرویس مختلف استفاده کنید", icon: "🌟", rarity: "epic", points: 250 },
    ];
    
    const unlockedTypes = new Set(achievements.map(a => a.achievement_type));
    
    const getRarityColor = (rarity: string) => ({
        common: 'bg-gray-100 text-gray-800 border-gray-300',
        rare: 'bg-blue-100 text-blue-800 border-blue-300',
        epic: 'bg-purple-100 text-purple-800 border-purple-300',
        legendary: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    }[rarity] || 'bg-gray-100 text-gray-800');
    
    const getRarityText = (rarity: string) => ({
        common: 'معمولی', rare: 'نادر', epic: 'حماسی', legendary: 'افسانه‌ای'
    }[rarity] || rarity);

    const leaderboard = [
        { rank: 1, name: "کاربر 1", points: 5000, level: 50 },
        { rank: 2, name: "کاربر 2", points: 4500, level: 45 },
        { rank: 3, name: "کاربر 3", points: 4000, level: 40 },
    ];

  return (
    <div className="min-h-screen bg-transparent p-0 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 gradient-text">دستاوردها و امتیازات</h1>
          <p className="text-gray-600">پیشرفت خود را دنبال کنید و جوایز کسب کنید</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Star />سطح و پیشرفت</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-lg">{level}</div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium text-gray-600">سطح {level}</span><span className="text-sm font-medium text-gray-600">سطح {level + 1}</span></div>
                                <Progress value={progressToNextLevel} />
                                <p className="text-sm text-gray-600 mt-2">{wallet.total_points} / {nextLevelPoints} امتیاز</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                            <div className="text-center"><div className="flex items-center justify-center gap-1 mb-2"><Flame /><p className="text-2xl font-bold text-gray-800">{streak.current_streak}</p></div><p className="text-sm text-gray-600">روز استریک</p></div>
                            <div className="text-center"><div className="flex items-center justify-center gap-1 mb-2"><Trophy /><p className="text-2xl font-bold text-gray-800">{unlockedTypes.size}</p></div><p className="text-sm text-gray-600">دستاورد</p></div>
                            <div className="text-center"><div className="flex items-center justify-center gap-1 mb-2"><Zap /><p className="text-2xl font-bold text-gray-800">{transactions.length}</p></div><p className="text-sm text-gray-600">تراکنش</p></div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            
            <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Crown />جدول رتبه‌بندی</CardTitle></CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {leaderboard.map((item) => (
                            <div key={item.rank} className={`p-3 rounded-xl ${item.rank === 1 ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300' : 'bg-white/50'}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${item.rank === 1 ? 'bg-yellow-500 text-white' : item.rank === 2 ? 'bg-gray-400 text-white' : 'bg-orange-400 text-white'}`}>{item.rank}</div>
                                    <div className="flex-1"><p className="font-medium text-gray-800">{item.name}</p><p className="text-xs text-gray-600">سطح {item.level}</p></div>
                                    <p className="font-bold text-gray-800">{item.points}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>

        <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="flex items-center gap-2 text-base"><Award />دستاوردها</CardTitle><Badge variant="outline">{unlockedTypes.size} / {allAchievements.length}</Badge></div></CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {allAchievements.map((achievement) => {
                        const isUnlocked = unlockedTypes.has(achievement.type);
                        return (
                            <div key={achievement.type} className={`p-4 rounded-xl border-2 transition-all ${isUnlocked ? 'bg-white shadow-md' : 'bg-gray-100 opacity-60'}`}>
                                <div className="flex items-start gap-3">
                                    <div className={`text-4xl ${!isUnlocked && 'grayscale opacity-50'}`}>{isUnlocked ? achievement.icon : '🔒'}</div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-800 mb-1">{achievement.title}</h4>
                                        <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                                        <div className="flex items-center gap-2">
                                            <Badge className={`${getRarityColor(achievement.rarity)} border`}>{getRarityText(achievement.rarity)}</Badge>
                                            <Badge variant="outline">{achievement.points} امتیاز</Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
};
export default GamificationPage;
