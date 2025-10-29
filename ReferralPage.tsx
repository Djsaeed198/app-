import React, { useState } from "react";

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
const Button: React.FC<{ children: React.ReactNode; className?: string; size?: string; onClick: () => void; disabled?: boolean; }> = ({ children, className, size, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors disabled:opacity-50 ${size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'} ${className}`}>{children}</button>
);
const Input: React.FC<{ value: string; readOnly: boolean; className?: string; }> = ({ value, readOnly, className }) => (
  <input value={value} readOnly={readOnly} className={`w-full bg-transparent border-none focus:ring-0 text-sm ${className}`} />
);
const Badge: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <span className={`px-2 py-1 text-xs font-medium rounded-full ${className}`}>{children}</span>
);

// --- Icon Components ---
const Icon: React.FC<{d: string; className?: string;}> = ({ d, className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const Users: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m9-11a4 4 0 110-8 4 4 0 010 8z" />;
const Copy: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />;
const Gift: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 12v10H4V12M2 7h20v5H2zM12 22V7" />;
const Check: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 6L9 17l-5-5" />;
const TrendingUp: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M23 6l-9.5 9.5-5-5L1 18" />;
const Award: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 8V4m0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m0 0v4m0 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m-4-6h8m-4 8h.01" />;


const ReferralPage = () => {
  const [referralCode, setReferralCode] = useState("DIACO-USER-A1B2C3");
  const [copied, setCopied] = useState(false);
  
  // Mock data
  const [myReferrals, setMyReferrals] = useState([
      { id: 1, referred_email: 'friend1@example.com', status: 'completed', reward_claimed: true, created_date: '2023-10-01', reward_amount: 20 },
      { id: 2, referred_email: 'friend2@example.com', status: 'completed', reward_claimed: false, reward_amount: 20, created_date: '2023-10-05' },
      { id: 3, referred_email: 'friend3@example.com', status: 'pending', reward_claimed: false, created_date: '2023-10-15', reward_amount: 20 },
  ]);
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const claimReward = (id: number) => {
      setMyReferrals(myReferrals.map(r => r.id === id ? {...r, reward_claimed: true} : r));
  };

  const referralLink = `${window.location.origin}/?ref=${referralCode}`;
  
  const stats = {
    total: myReferrals.length,
    completed: myReferrals.filter(r => r.status === 'completed').length,
    pending: myReferrals.filter(r => r.status !== 'completed').length,
    totalEarned: myReferrals.filter(r => r.reward_claimed).reduce((sum, r) => sum + (r.reward_amount || 0), 0),
  };

  return (
    <div className="min-h-screen bg-transparent p-0 sm:p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 gradient-text">برنامه دعوت از دوستان</h1>
          <p className="text-gray-600">دوستان خود را دعوت کنید و پاداش دریافت کنید</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card><CardContent className="p-6"><div className="flex items-center justify-between mb-2"><p className="text-sm text-gray-600">کل دعوت‌ها</p><Users className="w-8 h-8 text-blue-600" /></div><p className="text-3xl font-bold text-gray-800">{stats.total}</p></CardContent></Card>
            <Card><CardContent className="p-6"><div className="flex items-center justify-between mb-2"><p className="text-sm text-gray-600">تکمیل شده</p><Check className="w-8 h-8 text-green-600" /></div><p className="text-3xl font-bold text-green-600">{stats.completed}</p></CardContent></Card>
            <Card><CardContent className="p-6"><div className="flex items-center justify-between mb-2"><p className="text-sm text-gray-600">در انتظار</p><TrendingUp className="w-8 h-8 text-orange-600" /></div><p className="text-3xl font-bold text-orange-600">{stats.pending}</p></CardContent></Card>
            <Card><CardContent className="p-6"><div className="flex items-center justify-between mb-2"><p className="text-sm text-gray-600">کل درآمد</p><Gift className="w-8 h-8 text-purple-600" /></div><p className="text-3xl font-bold text-purple-600">${stats.totalEarned}</p></CardContent></Card>
        </div>

        {/* Referral Link */}
        <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">لینک دعوت شما</h2>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
                <Input value={referralLink} readOnly className="text-white placeholder:text-white/70" />
                <Button onClick={() => copyToClipboard(referralLink)} className="bg-white text-blue-600 hover:bg-white/90 whitespace-nowrap">
                  {copied ? <><Check className="w-4 h-4 ml-2" />کپی شد</> : <><Copy className="w-4 h-4 ml-2" />کپی لینک</>}
                </Button>
              </div>
              <p className="mt-4 text-white/80">کد دعوت شما: <span className="font-mono font-bold">{referralCode}</span></p>
            </div>
            <CardContent>
              <h3 className="text-xl font-bold mb-4">چگونه کار می‌کند؟</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    {num: 1, title: 'لینک را به اشتراک بگذارید', desc: 'لینک دعوت خود را با دوستان به اشتراک بگذارید'},
                    {num: 2, title: 'دوستان ثبت‌نام کنند', desc: 'دوستان شما با لینک شما ثبت‌نام می‌کنند'},
                    {num: 3, title: 'پاداش دریافت کنید', desc: 'برای هر دعوت موفق $20 پاداش بگیرید'}
                ].map(step => (
                    <div key={step.num} className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">{step.num}</div>
                        <h4 className="font-bold mb-2">{step.title}</h4>
                        <p className="text-sm text-gray-600">{step.desc}</p>
                    </div>
                ))}
              </div>
            </CardContent>
        </Card>

        {/* Referrals List */}
        <Card>
            <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Users className="w-5 h-5 text-blue-600" />دعوت‌های شما ({myReferrals.length})</CardTitle></CardHeader>
            <CardContent>
              {myReferrals.length === 0 ? (
                <div className="text-center py-12"><Users className="w-16 h-16 mx-auto mb-4 text-gray-400" /><p className="text-gray-500">هنوز کسی را دعوت نکرده‌اید</p></div>
              ) : (
                <div className="space-y-3">
                  {myReferrals.map((referral) => (
                    <div key={referral.id} className="p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-800">{referral.referred_email || 'در انتظار ثبت‌نام'}</p>
                          <p className="text-sm text-gray-600">{new Date(referral.created_date).toLocaleDateString('fa-IR')}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={referral.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}>
                            {referral.status === 'completed' ? 'تکمیل شده' : 'در انتظار'}
                          </Badge>
                          {referral.status === 'completed' && !referral.reward_claimed && (
                            <Button size="sm" onClick={() => claimReward(referral.id)} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white"><Award className="w-4 h-4 ml-2" />دریافت پاداش</Button>
                          )}
                          {referral.reward_claimed && <Badge className="bg-purple-100 text-purple-800">دریافت شده</Badge>}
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
  );
};
export default ReferralPage;
