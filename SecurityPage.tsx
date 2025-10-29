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
const Button: React.FC<{ children: React.ReactNode; className?: string; variant?: string; size?: string; onClick: () => void; disabled?: boolean; }> = ({ children, className, variant, size, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors disabled:opacity-50 ${size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'} ${variant === 'outline' ? 'border border-gray-300 bg-transparent hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'} ${className}`}>{children}</button>
);
const Input: React.FC<{ type?: string, value: string | number, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string, maxLength?: number, min?: number, max?: number, disabled?: boolean, className?: string; }> = (props) => (
  <input {...props} className={`w-full bg-gray-100 border-transparent rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200 ${props.className}`} />
);
const Label: React.FC<{ children: React.ReactNode; }> = ({ children }) => (
  <label className="block text-sm font-medium text-gray-700 mb-1">{children}</label>
);
const Badge: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <span className={`px-2 py-1 text-xs font-medium rounded-full ${className}`}>{children}</span>
);
const Switch: React.FC<{ checked: boolean; onCheckedChange: (checked: boolean) => void; }> = ({ checked, onCheckedChange }) => (
    <button onClick={() => onCheckedChange(!checked)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-300'}`}>
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
);
const Tabs: React.FC<{ defaultValue: string, children: React.ReactNode, className?: string; }> = ({ defaultValue, children, className }) => <div className={className}>{children}</div>;
const TabsList: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => <div className={`flex border-b ${className}`}>{children}</div>;
const TabsTrigger: React.FC<{ value: string, children: React.ReactNode, activeTab: string, setActiveTab: (value: string) => void; }> = ({ value, children, activeTab, setActiveTab }) => (
    <button onClick={() => setActiveTab(value)} className={`flex-1 py-3 text-sm font-semibold text-center transition-colors ${activeTab === value ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
        {children}
    </button>
);
const TabsContent: React.FC<{ value: string, children: React.ReactNode, activeTab: string; className?: string; }> = ({ value, children, activeTab, className }) => (
    <div className={`${activeTab === value ? 'block' : 'hidden'} ${className || ''}`.trim()}>{children}</div>
);

// --- Icon Components ---
const Icon: React.FC<{d: string; className?: string;}> = ({ d, className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const Shield: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const Lock: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8zM7 11V7a5 5 0 0110 0v4" />;
const Activity: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M22 12h-4l-3 9L9 3l-3 9H2" />;
const AlertTriangle: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" />;
const Check: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 6L9 17l-5-5" />;
const Key: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />;
const Eye: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z" />;
const EyeOff: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" />;
const Smartphone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M5 2h14a2 2 0 012 2v16a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2zM12 18h.01" />;


const SecurityPage = () => {
  const [activeTab, setActiveTab] = useState("settings");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [transactionLimit, setTransactionLimit] = useState(1000);

  const securityLogs = [
      { id: 1, action_type: 'login', description: 'ورود موفق به حساب', status: 'success', created_date: '2023-10-26T10:00:00Z', ip_address: '192.168.1.1' },
      { id: 2, action_type: 'password_change', description: 'رمز عبور تغییر کرد', status: 'success', created_date: '2023-10-25T15:30:00Z', ip_address: '192.168.1.1' },
      { id: 3, action_type: 'suspicious_activity', description: 'تلاش برای ورود از دستگاه ناشناس', status: 'suspicious', created_date: '2023-10-24T08:00:00Z', ip_address: '10.0.0.1' },
  ];
  
  const getActionIcon = (actionType: string) => {
    switch (actionType) {
      case 'login': return <Check className="w-4 h-4 text-green-600" />;
      case 'password_change': return <Key className="w-4 h-4 text-blue-600" />;
      case 'suspicious_activity': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };
  
  const getActionText = (actionType: string) => ({
      login: 'ورود',
      password_change: 'تغییر رمز',
      suspicious_activity: 'فعالیت مشکوک'
  }[actionType] || actionType);

  return (
    <div className="min-h-screen bg-transparent p-0 sm:p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 gradient-text">امنیت حساب</h1>
          <p className="text-gray-600">مدیریت تنظیمات امنیتی و فعالیت‌های حساب</p>
        </div>

        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="settings" activeTab={activeTab} setActiveTab={setActiveTab}>تنظیمات امنیتی</TabsTrigger>
            <TabsTrigger value="activity" activeTab={activeTab} setActiveTab={setActiveTab}>فعالیت حساب</TabsTrigger>
          </TabsList>

          <TabsContent value="settings" activeTab={activeTab} className="space-y-6">
            <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Key />تنظیم پین امنیتی</CardTitle></CardHeader>
                <CardContent className="space-y-4"><p className="text-sm text-gray-600">یک پین 4 رقمی برای تایید تراکنش‌های حساس تنظیم کنید</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2"><Label>پین جدید</Label>
                            <div className="relative">
                                <Input type={showPin ? "text" : "password"} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="****" maxLength={4} className="pr-10" />
                                <button type="button" onClick={() => setShowPin(!showPin)} className="absolute left-3 top-1/2 transform -translate-y-1/2">{showPin ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}</button>
                            </div>
                        </div>
                        <div className="space-y-2"><Label>تکرار پین</Label><Input type={showPin ? "text" : "password"} value={confirmPin} onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="****" maxLength={4} /></div>
                    </div>
                    <Button onClick={() => {}} disabled={!pin || !confirmPin || pin !== confirmPin} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"><Lock className="w-4 h-4 ml-2" />تنظیم پین</Button>
                </CardContent>
            </Card>
            <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Smartphone />احراز هویت دو مرحله‌ای</CardTitle></CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div><h4 className="font-medium mb-1">فعال‌سازی 2FA</h4><p className="text-sm text-gray-600">یک لایه امنیتی اضافی برای حساب خود اضافه کنید</p></div>
                        <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                    </div>
                    {twoFactorEnabled && <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg"><p className="text-sm text-green-800 flex items-center gap-2"><Check />احراز هویت دو مرحله‌ای فعال است</p></div>}
                </CardContent>
            </Card>
            <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Shield />محدودیت تراکنش</CardTitle></CardHeader>
                <CardContent className="space-y-4"><p className="text-sm text-gray-600">حداکثر مبلغ تراکنش در هر روز را تنظیم کنید</p>
                    <div className="space-y-2"><Label>حداکثر مبلغ روزانه (دلار)</Label>
                        <div className="flex gap-2"><Input type="number" value={transactionLimit} onChange={(e) => setTransactionLimit(Number(e.target.value))} min={100} max={10000} /><Button onClick={() => {}} variant="outline">ذخیره</Button></div>
                    </div>
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg"><p className="text-sm text-blue-800">💡 محدودیت فعلی: ${transactionLimit} در روز</p></div>
                </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="activity" activeTab={activeTab}>
            <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Activity />فعالیت‌های اخیر</CardTitle></CardHeader>
                <CardContent>
                  {securityLogs.length === 0 ? (<div className="text-center py-12"><Activity className="w-16 h-16 mx-auto mb-4 text-gray-400" /><p className="text-gray-500">فعالیتی ثبت نشده است</p></div>
                  ) : (
                    <div className="space-y-3">
                      {securityLogs.map((log) => (
                        <div key={log.id} className="p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-colors">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">{getActionIcon(log.action_type)}</div>
                              <div>
                                <p className="font-medium text-gray-800">{getActionText(log.action_type)}</p>
                                <p className="text-sm text-gray-600 mt-1">{log.description}</p>
                                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                                  <span>{new Date(log.created_date).toLocaleString('fa-IR')}</span>
                                  {log.ip_address && <><span>•</span><span>IP: {log.ip_address}</span></>}
                                </div>
                              </div>
                            </div>
                            <Badge className={log.status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                {log.status === 'success' ? 'موفق' : 'مشکوک'}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
export default SecurityPage;
