import React, { useState } from 'react';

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
const Button: React.FC<{ children: React.ReactNode; className?: string; variant?: string; size?: string; onClick: () => void; }> = ({ children, className, variant, size, onClick }) => (
  <button onClick={onClick} className={`inline-flex items-center justify-center rounded-md font-semibold transition-colors ${size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'} ${variant === 'outline' ? 'border border-gray-300 bg-transparent hover:bg-gray-100' : variant === 'ghost' ? 'hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'} ${className}`}>{children}</button>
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
const Bell: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />;
const CheckCheck: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M18 6L7 17l-5-5M22 6l-7 7" />;
const Trash2: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" />;
const DollarSign: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />;
const Award: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 8V4m0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m0 0v4m0 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 0c-1.1 0-2 .9-2 2s.9 2 2 2m-4-6h8m-4 8h.01" />;
const Users: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m9-11a4 4 0 110-8 4 4 0 010 8z" />;
const Shield: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const Sparkles: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 3L9.9 7.8 5 9.9 9.9 12 12 16.8 14.1 12 19 9.9 14.1 7.8 12 3z" />;

const initialNotifications = [
    { id: 1, type: 'transaction', title: 'تراکنش موفق', message: 'خرید گیفت کارت 50 دلاری گوگل پلی با موفقیت انجام شد.', time: '۲ ساعت پیش', is_read: false, priority: 'medium' },
    { id: 2, type: 'promotion', title: 'تخفیف ویژه', message: '۲۰٪ تخفیف برای خرید eSIM ترکیه تا پایان هفته.', time: '۱ روز پیش', is_read: false, priority: 'low' },
    { id: 3, type: 'security', title: 'به‌روزرسانی امنیتی', message: 'رمز عبور شما با موفقیت تغییر کرد.', time: '۳ روز پیش', is_read: true, priority: 'high' },
    { id: 4, type: 'achievement', title: 'دستاورد جدید!', message: 'شما به دستاورد "خرید اول" رسیدید.', time: '۴ روز پیش', is_read: false, priority: 'medium' },
    { id: 5, type: 'referral', title: 'دعوت موفق', message: 'دوست شما با کد شما ثبت‌نام کرد. پاداش شما در دسترس است.', time: '۵ روز پیش', is_read: true, priority: 'medium' },
];

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [filter, setFilter] = useState("all");

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, is_read: true })));
    };

    const deleteNotification = (id: number) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const filteredNotifications = filter === "all"
        ? notifications
        : filter === "unread"
        ? notifications.filter(n => !n.is_read)
        : notifications.filter(n => n.type === filter);
    
    const unreadCount = notifications.filter(n => !n.is_read).length;

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'transaction': return <DollarSign className="w-5 h-5 text-green-600" />;
            case 'achievement': return <Award className="w-5 h-5 text-yellow-600" />;
            case 'referral': return <Users className="w-5 h-5 text-blue-600" />;
            case 'security': return <Shield className="w-5 h-5 text-red-600" />;
            case 'promotion': return <Sparkles className="w-5 h-5 text-purple-600" />;
            default: return <Bell className="w-5 h-5 text-gray-600" />;
        }
    };
    
  return (
    <div className="max-w-5xl mx-auto space-y-8">
        <div>
            <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-bold mb-2 gradient-text">اعلان‌ها</h1>
                  <p className="text-gray-600">مدیریت اعلان‌ها و پیام‌های سیستم</p>
                </div>
                {unreadCount > 0 && <Badge className="bg-red-500 text-white text-lg px-4 py-2">{unreadCount} جدید</Badge>}
            </div>
        </div>

        <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2"><Bell />اعلان‌های شما</CardTitle>
                {unreadCount > 0 && (
                  <Button variant="outline" size="sm" onClick={markAllAsRead}>
                    <CheckCheck className="w-4 h-4 ml-2" />
                    علامت‌گذاری همه
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6 border-b">
                    {['all', 'unread', 'transaction', 'achievement', 'referral', 'security'].map(f => (
                        <button key={f} onClick={() => setFilter(f)} className={`py-3 text-sm font-semibold text-center transition-colors ${filter === f ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                           {
                                {all: 'همه', unread: 'خوانده نشده', transaction: 'تراکنش', achievement: 'دستاورد', referral: 'دعوت', security: 'امنیت'}[f]
                           }
                        </button>
                    ))}
                </div>

                <div className="space-y-3">
                  {filteredNotifications.length === 0 ? (
                    <div className="text-center py-12">
                      <Bell className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                      <p className="text-gray-500">اعلانی وجود ندارد</p>
                    </div>
                  ) : (
                    filteredNotifications.map((notification) => (
                      <div key={notification.id} className={`p-4 rounded-xl transition-all ${!notification.is_read ? 'bg-white shadow-md border-r-4 border-blue-500' : 'bg-white/50'}`}>
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${!notification.is_read ? 'bg-blue-50' : 'bg-gray-100'}`}>
                            {getTypeIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className={`font-bold ${!notification.is_read && 'text-blue-600'}`}>{notification.title}</h4>
                            <p className="text-sm text-gray-600 my-2">{notification.message}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">{notification.time}</span>
                              <div className="flex items-center gap-1">
                                {!notification.is_read && <Button size="sm" variant="ghost" onClick={() => markAsRead(notification.id)}><CheckCheck className="w-4 h-4" /></Button>}
                                <Button size="sm" variant="ghost" onClick={() => deleteNotification(notification.id)} className="text-red-500 hover:text-red-600"><Trash2 className="w-4 h-4" /></Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
            </CardContent>
        </Card>
    </div>
  );
};

export default NotificationsPage;