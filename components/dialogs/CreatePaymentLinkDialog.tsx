import React, { useState } from 'react';

interface CreatePaymentLinkDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (link: { amount: number; currency: string; description: string; expiryDate?: string }) => void;
}

const CreatePaymentLinkDialog: React.FC<CreatePaymentLinkDialogProps> = ({ isOpen, onClose, onCreate }) => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [description, setDescription] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;
    
    onCreate({
        amount: parseFloat(amount),
        currency,
        description,
        expiryDate: expiryDate || undefined,
    });
    onClose();
    // Reset form
    setAmount('');
    setCurrency('USD');
    setDescription('');
    setExpiryDate('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 scale-100 opacity-100" dir="rtl">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">ایجاد لینک پرداخت جدید</h2>
          <p className="text-gray-600 mb-6">مبلغ، ارز و توضیحات را وارد کنید.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">مبلغ</label>
              <input 
                type="number" 
                id="amount" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="0.00"
                className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">ارز</label>
              <select 
                id="currency" 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="IRR">IRR (تومان)</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">توضیحات</label>
            <textarea 
              id="description" 
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="مثلا: هزینه پروژه طراحی لوگو"
              className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div>
            <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">تاریخ انقضا (اختیاری)</label>
            <input 
              type="date" 
              id="expiryDate" 
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]} // Prevent selecting past dates
              className="w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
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
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-shadow glow-effect disabled:opacity-50"
              disabled={!amount || !description}
            >
              ایجاد لینک
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePaymentLinkDialog;