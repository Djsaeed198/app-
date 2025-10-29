import React from 'react';

interface BuyVirtualNumberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  countryName: string;
  countryFlag: string;
}

const BuyVirtualNumberDialog: React.FC<BuyVirtualNumberDialogProps> = ({ isOpen, onClose, countryName, countryFlag }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 scale-100 opacity-100" dir="rtl">
        <div className="flex flex-col items-center text-center">
          <span className="text-7xl mb-4">{countryFlag}</span>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">خرید شماره مجازی {countryName}</h2>
          <p className="text-gray-600 mb-6">پلن مورد نظر خود را انتخاب کنید.</p>
        </div>
        
        <form className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">نوع سرویس</label>
                <div className="grid grid-cols-2 gap-2">
                    <button type="button" className="p-3 bg-blue-100 border-2 border-blue-500 rounded-lg text-center font-semibold focus:outline-none">فقط پیامک</button>
                    <button type="button" className="p-3 bg-gray-100 rounded-lg text-center font-semibold hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500">پیامک و تماس</button>
                </div>
            </div>

            <div>
                <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">مدت اعتبار</label>
                <select id="duration" className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>۱ ماهه</option>
                <option>۳ ماهه</option>
                <option>۱ ساله</option>
                </select>
            </div>

            <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center text-lg font-bold text-gray-800">
                <span>مبلغ کل:</span>
                <span>$5.00</span>
                </div>
            </div>
            
            <div className="flex gap-4 pt-4">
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
                پرداخت و فعال‌سازی
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default BuyVirtualNumberDialog;
