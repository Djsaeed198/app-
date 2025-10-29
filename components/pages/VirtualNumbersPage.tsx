import React, { useState } from 'react';
import BuyVirtualNumberDialog from '../dialogs/BuyVirtualNumberDialog';

const countries = [
    { name: 'ایالات متحده آمریکا', flag: '🇺🇸', price: 5.00 },
    { name: 'کانادا', flag: '🇨🇦', price: 6.00 },
    { name: 'انگلستان', flag: '🇬🇧', price: 7.50 },
    { name: 'آلمان', flag: '🇩🇪', price: 8.00 },
    { name: 'استرالیا', flag: '🇦🇺', price: 10.00 },
];

const VirtualNumbersPage = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState({ name: '', flag: '' });

    const openDialog = (country: { name: string, flag: string }) => {
        setSelectedCountry(country);
        setIsDialogOpen(true);
    };
    
    const closeDialog = () => setIsDialogOpen(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">شماره مجازی</h1>
        <p className="text-gray-600">یک شماره مجازی برای دریافت پیامک و تماس از کشور دلخواه خود تهیه کنید.</p>
      </div>

       <div className="glass-card p-6 shadow-xl border-none">
        <div className="space-y-4">
            {countries.map(country => (
                <div key={country.name} className="flex items-center justify-between p-4 bg-white/50 rounded-xl">
                    <div className="flex items-center gap-4">
                        <span className="text-4xl">{country.flag}</span>
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">{country.name}</h3>
                            <p className="text-sm text-gray-600">شروع قیمت از ${country.price.toFixed(2)}</p>
                        </div>
                    </div>
                    <button onClick={() => openDialog(country)} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                        خرید
                    </button>
                </div>
            ))}
        </div>
      </div>
      
      <BuyVirtualNumberDialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
        countryName={selectedCountry.name}
        countryFlag={selectedCountry.flag}
      />
    </div>
  );
};

export default VirtualNumbersPage;
