import React, { useState } from 'react';
import CreatePaymentLinkDialog from '../dialogs/CreatePaymentLinkDialog';
import { Currency } from '../../App';

// --- Helper UI Components ---
const Card: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`glass-card border-none shadow-xl ${className}`}>{children}</div>
);
const CardHeader: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-6 pb-4 ${className}`}>{children}</div>
);
const CardTitle: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <h3 className={`font-bold text-gray-800 ${className}`}>{children}</h3>
);
const CardContent: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);
const Button: React.FC<{ children: React.ReactNode; className?: string; onClick: () => void; }> = ({ children, className, onClick }) => (
  <button onClick={onClick} className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors px-4 py-2 ${className}`}>{children}</button>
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
const Plus: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 5v14m-7-7h14" />;
const Copy: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />;
const Check: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 6L9 17l-5-5" />;

interface PaymentLink {
    id: number;
    description: string;
    amount: number;
    currency: string;
    status: 'Paid' | 'Pending';
    url: string;
    expiryDate?: string;
}

const initialLinks: PaymentLink[] = [
    { id: 1, description: 'پروژه طراحی لوگو', amount: 150, currency: 'USD', status: 'Paid', url: 'https://diaco.pay/link/xyz123', expiryDate: '2024-12-31' },
    { id: 2, description: 'هزینه مشاوره', amount: 50, currency: 'EUR', status: 'Pending', url: 'https://diaco.pay/link/abc456', expiryDate: '2025-01-15' },
    { id: 3, description: 'فروش محصول دیجیتال', amount: 25, currency: 'USD', status: 'Pending', url: 'https://diaco.pay/link/def789' },
    { id: 4, description: 'لینک منقضی شده', amount: 100, currency: 'USD', status: 'Pending', url: 'https://diaco.pay/link/ghi012', expiryDate: '2023-01-01' },
];

interface PaymentLinksPageProps {
    displayCurrency: Currency;
    setDisplayCurrency: (currency: Currency) => void;
    convertCurrency: (amount: number, from: string, to: Currency) => number;
}

type LinkStatus = 'Paid' | 'Pending' | 'Expired';


const PaymentLinksPage: React.FC<PaymentLinksPageProps> = ({ displayCurrency, setDisplayCurrency, convertCurrency }) => {
    const [links, setLinks] = useState(initialLinks);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const handleCreateLink = (newLink: { amount: number; currency: string; description: string; expiryDate?: string }) => {
        const newId = links.length > 0 ? Math.max(...links.map(l => l.id)) + 1 : 1;
        setLinks(prev => [{
            id: newId,
            ...newLink,
            status: 'Pending',
            url: `https://diaco.pay/link/${Math.random().toString(36).substring(7)}`
        }, ...prev]);
    };
    
    const handleCopy = (id: number, url: string) => {
        navigator.clipboard.writeText(url);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    }

    const getLinkStatus = (link: PaymentLink): LinkStatus => {
        if (link.status === 'Paid') return 'Paid';
        if (link.expiryDate && new Date(link.expiryDate) < new Date()) return 'Expired';
        return 'Pending';
    };
    
    const StatusBadge: React.FC<{status: LinkStatus}> = ({status}) => {
        const statusClasses: Record<LinkStatus, string> = {
            'Paid': 'bg-green-100 text-green-700',
            'Pending': 'bg-yellow-100 text-yellow-700',
            'Expired': 'bg-red-100 text-red-700'
        };
        const statusText: Record<LinkStatus, string> = {
            'Paid': 'پرداخت شده',
            'Pending': 'در انتظار پرداخت',
            'Expired': 'منقضی شده'
        }
        return (
            <Badge className={statusClasses[status]}>
                {statusText[status]}
            </Badge>
        )
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">لینک‌های پرداخت</h1>
                    <p className="text-gray-600">لینک‌های پرداخت خود را ایجاد و مدیریت کنید.</p>
                </div>
                 <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <label htmlFor="currency-select-pl" className="text-sm font-medium text-gray-600">نمایش ارز:</label>
                        <select
                            id="currency-select-pl"
                            value={displayCurrency}
                            onChange={(e) => setDisplayCurrency(e.target.value as Currency)}
                            className="bg-white/50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="IRR">IRR (تومان)</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                        </select>
                    </div>
                    <Button onClick={() => setIsDialogOpen(true)} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white gap-2">
                        <Plus className="w-5 h-5" />
                        <span>ایجاد لینک جدید</span>
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-base">لینک‌های ایجاد شده</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full text-right min-w-[700px]">
                            <thead>
                                <tr className="border-b-2 border-gray-200">
                                    <th className="p-4 text-sm font-semibold text-gray-500">توضیحات</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500">تاریخ انقضا</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500">وضعیت</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500 text-left">مبلغ ({displayCurrency})</th>
                                    <th className="p-4 text-sm font-semibold text-gray-500 text-center">عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {links.map(link => {
                                    const convertedAmount = convertCurrency(link.amount, link.currency, displayCurrency);
                                    const currentStatus = getLinkStatus(link);
                                    return (
                                        <tr key={link.id} className="border-b border-gray-100 hover:bg-white/50">
                                            <td className="p-4 font-medium text-gray-800">{link.description}</td>
                                            <td className="p-4 text-gray-600 text-sm">
                                                {link.expiryDate ? new Date(link.expiryDate).toLocaleDateString('fa-IR') : '—'}
                                            </td>
                                            <td className="p-4"><StatusBadge status={currentStatus}/></td>
                                            <td className="p-4 font-bold text-left text-gray-800">
                                                <div>
                                                    {convertedAmount.toLocaleString('fa-IR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </div>
                                                {link.currency !== displayCurrency && (
                                                    <div className="text-xs font-normal text-gray-500 mt-1">
                                                        {link.amount.toFixed(2)} {link.currency}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="p-4 text-center">
                                                <Button onClick={() => handleCopy(link.id, link.url)} className="bg-gray-200 text-gray-700 hover:bg-gray-300 gap-2">
                                                    {copiedId === link.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                                                    {copiedId === link.id ? 'کپی شد' : 'کپی'}
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <CreatePaymentLinkDialog
                isOpen={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                onCreate={handleCreateLink}
            />
        </div>
    );
};

export default PaymentLinksPage;