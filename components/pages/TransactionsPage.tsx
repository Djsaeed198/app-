import React from 'react';
import { Currency } from '../../App';

const transactions = [
    { id: 1, description: 'خرید گیفت کارت گوگل پلی', type: 'purchase', amount: -50, currency: 'USD', date: '2023-10-26', status: 'موفق' },
    { id: 2, description: 'پاداش دعوت از دوستان', type: 'reward', amount: 20, currency: 'USD', date: '2023-10-25', status: 'موفق' },
    { id: 7, description: 'پرداخت از طریق لینک: پروژه طراحی', type: 'deposit', amount: 150, currency: 'USD', date: '2023-10-27', status: 'موفق' },
    { id: 3, description: 'شارژ کیف پول', type: 'deposit', amount: 100, currency: 'EUR', date: '2023-10-24', status: 'موفق' },
    { id: 4, description: 'خرید vpn', type: 'purchase', amount: -5, currency: 'USD', date: '2023-10-23', status: 'موفق' },
    { id: 5, description: 'خرید شماره مجازی', type: 'purchase', amount: -10, currency: 'USD', date: '2023-10-22', status: 'ناموفق' },
    { id: 6, description: 'شارژ کیف پول', type: 'deposit', amount: 200, currency: 'USD', date: '2023-10-21', status: 'در حال انجام' },
];

const StatusBadge: React.FC<{status: string}> = ({status}) => {
    const statusClasses = {
        'موفق': 'bg-green-100 text-green-700',
        'ناموفق': 'bg-red-100 text-red-700',
        'در حال انجام': 'bg-yellow-100 text-yellow-700'
    };
    return (
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-700'}`}>
            {status}
        </span>
    )
}

interface TransactionsPageProps {
    displayCurrency: Currency;
    setDisplayCurrency: (currency: Currency) => void;
    convertCurrency: (amount: number, from: string, to: Currency) => number;
}

const TransactionsPage: React.FC<TransactionsPageProps> = ({ displayCurrency, setDisplayCurrency, convertCurrency }) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">تراکنش‌ها</h1>
          <p className="text-gray-600">تاریخچه کامل تراکنش‌های خود را مشاهده کنید.</p>
        </div>
        <div className="flex items-center gap-2">
            <label htmlFor="currency-select" className="text-sm font-medium text-gray-600">نمایش ارز:</label>
            <select
                id="currency-select"
                value={displayCurrency}
                onChange={(e) => setDisplayCurrency(e.target.value as Currency)}
                className="bg-white/50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="IRR">IRR (تومان)</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
            </select>
        </div>
      </div>

      <div className="glass-card p-6 shadow-xl border-none">
        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="p-4 text-sm font-semibold text-gray-500">شناسه</th>
                <th className="p-4 text-sm font-semibold text-gray-500">توضیحات</th>
                <th className="p-4 text-sm font-semibold text-gray-500">تاریخ</th>
                <th className="p-4 text-sm font-semibold text-gray-500">وضعیت</th>
                <th className="p-4 text-sm font-semibold text-gray-500 text-left">مبلغ ({displayCurrency})</th>
              </tr>
            </thead>
            <tbody>
              {transactions.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(tx => {
                const convertedAmount = convertCurrency(Math.abs(tx.amount), tx.currency, displayCurrency);
                return (
                    <tr key={tx.id} className="border-b border-gray-100 hover:bg-white/50">
                    <td className="p-4 font-mono text-xs text-gray-500">{tx.id}</td>
                    <td className="p-4 font-medium text-gray-800">{tx.description}</td>
                    <td className="p-4 text-gray-600">{new Date(tx.date).toLocaleDateString('fa-IR')}</td>
                    <td className="p-4"><StatusBadge status={tx.status}/></td>
                    <td className={`p-4 font-bold text-left ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        <div>
                            {tx.amount > 0 ? '+' : '-'}
                            {convertedAmount.toLocaleString('fa-IR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        {tx.currency !== displayCurrency && (
                            <div className="text-xs font-normal text-gray-500 mt-1">
                                {tx.amount > 0 ? '+' : ''}{Math.abs(tx.amount).toFixed(2)} {tx.currency}
                            </div>
                        )}
                    </td>
                    </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;