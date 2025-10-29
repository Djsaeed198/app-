import React from 'react';

interface BuyESimDialogProps {
  isOpen: boolean;
  onClose: () => void;
  esimName: string;
  esimFlag: string;
}

const esimPlans = [
    { data: '1 GB', validity: '7 روز', price: 4.50 },
    { data: '3 GB', validity: '30 روز', price: 8.00 },
    { data: '5 GB', validity: '30 روز', price: 12.00 },
    { data: '10 GB', validity: '30 روز', price: 20.00 },
];

const BuyESimDialog: React.FC<BuyESimDialogProps> = ({ isOpen, onClose, esimName, esimFlag }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 transform transition-all duration-300 scale-100 opacity-100" dir="rtl">
        <div className="flex flex-col items-center text-center">
          <span className="text-7xl mb-4">{esimFlag}</span>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">خرید eSIM برای {esimName}</h2>
          <p className="text-gray-600 mb-6">بسته اینترنت مورد نظر خود را انتخاب کنید.</p>
        </div>
        
        <div className="space-y-3">
            {esimPlans.map(plan => (
                <button key={plan.data} className="w-full text-right p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 focus:outline-none focus:border-blue-500 focus:bg-blue-50 transition-colors">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-bold text-lg text-gray-800">{plan.data}</p>
                            <p className="text-sm text-gray-600">اعتبار: {plan.validity}</p>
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

export default BuyESimDialog;
