import React from 'react';

interface BuyGiftCardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cardName: string;
  cardLogo: string;
}

const BuyGiftCardDialog: React.FC<BuyGiftCardDialogProps> = ({ isOpen, onClose, cardName, cardLogo }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 scale-100 opacity-100" dir="rtl">
        <div className="flex flex-col items-center text-center">
          <img src={cardLogo} alt={cardName} className="h-24 w-auto object-contain mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">خرید گیفت کارت {cardName}</h2>
          <p className="text-gray-600 mb-6">مبلغ و تعداد مورد نظر خود را انتخاب کنید.</p>
        </div>
        
        <form className="space-y-4">
          <div>
            <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-1">منطقه</label>
            <select id="region" className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>ایالات متحده آمریکا (USD)</option>
              <option>اروپا (EUR)</option>
              <option>انگلستان (GBP)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">مبلغ</label>
            <div className="grid grid-cols-3 gap-2">
              {['$10', '$25', '$50', '$100', 'سایر'].map(amount => (
                <button key={amount} type="button" className="p-3 bg-gray-100 rounded-lg text-center font-semibold hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                  {amount}
                </button>
              ))}
            </div>
          </div>
           <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">تعداد</label>
            <input type="number" id="quantity" defaultValue="1" className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center text-lg font-bold text-gray-800">
              <span>مبلغ کل:</span>
              <span>$25.00</span>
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
              افزودن به سبد خرید
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BuyGiftCardDialog;
