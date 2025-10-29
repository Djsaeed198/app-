import React from 'react';

interface BuyVPNDialogProps {
  isOpen: boolean;
  onClose: () => void;
  vpnName: string;
  vpnLogo: string;
}

const vpnPlans = [
    { duration: '۱ ماهه', price: 5.00 },
    { duration: '۶ ماهه', price: 25.00, popular: true },
    { duration: '۱ ساله', price: 45.00 },
];

const BuyVPNDialog: React.FC<BuyVPNDialogProps> = ({ isOpen, onClose, vpnName, vpnLogo }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 transform transition-all duration-300 scale-100 opacity-100" dir="rtl">
        <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center glow-effect mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d={vpnLogo}></path>
                </svg>
            </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">خرید اشتراک {vpnName}</h2>
          <p className="text-gray-600 mb-6">پلن مورد نظر خود را برای اتصال امن انتخاب کنید.</p>
        </div>
        
        <div className="space-y-3">
            {vpnPlans.map(plan => (
                <button key={plan.duration} className="relative w-full text-right p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 focus:outline-none focus:border-blue-500 focus:bg-blue-50 transition-colors">
                    {plan.popular && <div className="absolute -top-3 left-4 bg-yellow-400 text-white text-xs font-bold px-3 py-1 rounded-full">محبوب‌ترین</div>}
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-bold text-lg text-gray-800">{plan.duration}</p>
                        </div>
                        <p className="font-bold text-lg text-blue-600">${plan.price.toFixed(2)}</p>
                    </div>
                </button>
            ))}
        </div>
          
        <div className="flex gap-4 pt-6 mt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-xl transition-colors"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-shadow glow-effect"
            >
              خرید و فعال‌سازی
            </button>
        </div>
      </div>
    </div>
  );
};

export default BuyVPNDialog;
