
import React, { useState, useEffect } from 'react';
import { Currency } from '../../App';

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
const Icon: React.FC<{ d: string; className?: string; }> = ({ d, className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const DollarSign: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />;
const Euro: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M4 10h12M4 14h12M18 6a4 4 0 00-4-4h-4a4 4 0 000 8h4a4 4 0 010 8h-4a4 4 0 01-4-4" />;
const WalletIcon: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />;
const Plus: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 5v14m-7-7h14" />;
const RefreshCw: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M23 4v6h-6m-3-3a9 9 0 10-2.12 15.35" />;

interface WalletPageProps {
    displayCurrency: Currency;
    setDisplayCurrency: (currency: Currency) => void;
    convertCurrency: (amount: number, from: string, to: Currency) => number;
    exchangeRates: {
        USD: { EUR: number; IRR: number };
        EUR: { USD: number; IRR: number };
        IRR: { USD: number; EUR: number };
    }
}

const WalletPage: React.FC<WalletPageProps> = ({ exchangeRates }) => {
    const [lastUpdated, setLastUpdated] = useState(new Date());
    // Mock data
    const wallet = { balance_usd: 1250.75, balance_eur: 850.50, balance_irr: 50000000 };
    const recentTransactions = [
        { id: 1, description: 'خرید گیفت کارت گوگل پلی', type: 'purchase', amount: -50, currency: 'USD', date: '2023-10-26' },
        { id: 2, description: 'پاداش دعوت از دوستان', type: 'reward', amount: 20, currency: 'USD', date: '2023-10-25' },
        { id: 3, description: 'شارژ کیف پول', type: 'deposit', amount: 100, currency: 'EUR', date: '2023-10-24' },
        { id: 4, description: 'خرید vpn', type: 'purchase', amount: -5, currency: 'USD', date: '2023-10-23' },
    ];

    useEffect(() => {
        setLastUpdated(new Date());
    }, [exchangeRates]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">کیف پول</h1>
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
          <Plus className="w-5 h-5" />
          <span>افزایش موجودی</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
            <CardHeader><CardTitle><DollarSign />موجودی دلار</CardTitle></CardHeader>
            <CardContent><p className="text-4xl font-bold text-gray-800">${(wallet?.balance_usd || 0).toFixed(2)}</p></CardContent>
        </Card>
        <Card>
            <CardHeader><CardTitle><Euro />موجودی یورو</CardTitle></CardHeader>
            <CardContent><p className="text-4xl font-bold text-gray-800">€{(wallet?.balance_eur || 0).toFixed(2)}</p></CardContent>
        </Card>
        <Card>
            <CardHeader><CardTitle><WalletIcon />موجودی تومان</CardTitle></CardHeader>
            <CardContent><p className="text-4xl font-bold text-gray-800">{(wallet?.balance_irr || 0).toLocaleString('fa-IR')} ﷼</p></CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4"/>
              نرخ تبدیل ارز
            </CardTitle>
            <p className="text-xs text-gray-500">
              آخرین بروزرسانی: {lastUpdated.toLocaleTimeString('fa-IR')}
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-white/50 rounded-xl">
              <p className="text-sm text-gray-600">1 دلار آمریکا</p>
              <p className="text-xl font-bold text-gray-800">= {exchangeRates.USD.IRR.toLocaleString('fa-IR', {maximumFractionDigits: 0})} تومان</p>
            </div>
            <div className="p-4 bg-white/50 rounded-xl">
              <p className="text-sm text-gray-600">1 یورو</p>
              <p className="text-xl font-bold text-gray-800">= {exchangeRates.EUR.IRR.toLocaleString('fa-IR', {maximumFractionDigits: 0})} تومان</p>
            </div>
            <div className="p-4 bg-white/50 rounded-xl">
              <p className="text-sm text-gray-600">1 دلار آمریکا</p>
              <p className="text-xl font-bold text-gray-800">= {exchangeRates.USD.EUR.toFixed(2)} یورو</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>تاریخچه تراکنش‌ها</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-sm font-semibold text-gray-500">توضیحات</th>
                  <th className="p-3 text-sm font-semibold text-gray-500">نوع</th>
                  <th className="p-3 text-sm font-semibold text-gray-500">تاریخ</th>
                  <th className="p-3 text-sm font-semibold text-gray-500 text-left">مبلغ</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map(tx => (
                  <tr key={tx.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4 font-medium text-gray-800">{tx.description}</td>
                    <td className="p-4 text-gray-600">{tx.type}</td>
                    <td className="p-4 text-gray-600">{new Date(tx.date).toLocaleDateString('fa-IR')}</td>
                    <td className={`p-4 font-bold text-left ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)} {tx.currency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WalletPage;