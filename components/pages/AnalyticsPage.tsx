import React, { useState } from "react";
// FIX: Import Legend component from recharts
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend
} from "recharts";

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
const Badge: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <span className={`px-2 py-1 text-xs font-medium rounded-full ${className}`}>{children}</span>
);
const Select: React.FC<{value: string, onValueChange: (value: string) => void, children: React.ReactNode}> = ({ value, onValueChange, children }) => (
    <select value={value} onChange={(e) => onValueChange(e.target.value)} className="bg-white/50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
        {children}
    </select>
);
const SelectItem: React.FC<{value: string, children: React.ReactNode}> = ({ value, children }) => <option value={value}>{children}</option>;


// --- Icon Components ---
const Icon: React.FC<{d: string; className?: string;}> = ({ d, className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const TrendingUp: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M23 6l-9.5 9.5-5-5L1 18" />;
const TrendingDown: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M23 18l-9.5-9.5-5 5L1 6" />;
const DollarSign: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />;
const ShoppingBag: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />;
const Users: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m9-11a4 4 0 110-8 4 4 0 010 8z" />;
const Activity: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M22 12h-4l-3 9L9 3l-3 9H2" />;

const AnalyticsPage = () => {
  const [userRole, setUserRole] = useState("admin"); // Mock user role
  const [period, setPeriod] = useState("30");

  if (userRole !== 'admin') {
    return (
        <div className="text-center p-8">
            <h1 className="text-2xl font-bold text-red-500">Access Denied</h1>
            <p className="text-gray-600">You do not have permission to view this page.</p>
        </div>
    );
  }
  
  // Mock Data
  const totalRevenue = 125340.50;
  const totalUsers = 8452;
  const totalTransactions = 21043;
  const avgTransactionValue = totalRevenue / totalTransactions;
  const previousPeriodRevenue = 112000;
  const revenueChange = ((totalRevenue - previousPeriodRevenue) / previousPeriodRevenue * 100).toFixed(1);
  
  const categoryData = [
    { name: 'کارت هدیه', value: 45000 },
    { name: 'eSIM', value: 32000 },
    { name: 'VPN', value: 25000 },
    { name: 'شماره مجازی', value: 15000 },
    { name: 'کارت بازی', value: 8340.50 },
  ];
  
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return {
      date: date.toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' }),
      revenue: Math.random() * 3000 + 1000,
      transactions: Math.floor(Math.random() * 50 + 20),
      users: Math.floor(Math.random() * 20 + 5)
    };
  });

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="space-y-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold gradient-text">داشبورد تحلیلی</h1>
                <p className="text-gray-600">تحلیل عملکرد و آمار کسب‌وکار</p>
            </div>
            <Select value={period} onValueChange={setPeriod}>
                <SelectItem value="7">7 روز اخیر</SelectItem>
                <SelectItem value="30">30 روز اخیر</SelectItem>
                <SelectItem value="90">90 روز اخیر</SelectItem>
            </Select>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <Badge className="bg-green-100 text-green-800 gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {revenueChange}%
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-1">کل درآمد</p>
                <p className="text-3xl font-bold text-gray-800">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </CardContent>
            </Card>
             <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">تعداد تراکنش‌ها</p>
                <p className="text-3xl font-bold text-gray-800">{totalTransactions.toLocaleString()}</p>
              </CardContent>
            </Card>
             <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">تعداد کاربران</p>
                <p className="text-3xl font-bold text-gray-800">{totalUsers.toLocaleString()}</p>
              </CardContent>
            </Card>
             <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">میانگین تراکنش</p>
                <p className="text-3xl font-bold text-gray-800">${avgTransactionValue.toFixed(2)}</p>
              </CardContent>
            </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>روند درآمد روزانه</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={last30Days}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0066FF" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#0066FF" fillOpacity={1} fill="url(#colorRevenue)" name="درآمد" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>درآمد به تفکیک دسته</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8">
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
             <Card>
              <CardHeader><CardTitle>حجم تراکنش‌ها</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={last30Days}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="transactions" fill="#8B5CF6" name="تعداد تراکنش" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>رشد کاربران</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={last30Days}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#10B981" strokeWidth={2} name="کاربران جدید" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
        </div>
    </div>
  );
};

export default AnalyticsPage;