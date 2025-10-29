import React, { useState } from 'react';
import BuyESimDialog from '../dialogs/BuyESimDialog';

const esims = [
    { name: 'ترکیه', flag: '🇹🇷' },
    { name: 'امارات', flag: '🇦🇪' },
    { name: 'آلمان', flag: '🇩🇪' },
    { name: 'جهانی', flag: '🌍' },
    { name: 'آمریکا', flag: '🇺🇸' },
    { name: 'انگلستان', flag: '🇬🇧' },
    { name: 'اروپا', flag: '🇪🇺' },
    { name: 'آسیا', flag: '🌏' },
];

const ESimsPage = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedESim, setSelectedESim] = useState({ name: '', flag: '' });

    const openDialog = (esim: { name: string, flag: string }) => {
        setSelectedESim(esim);
        setIsDialogOpen(true);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
    };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">سیم‌کارت الکترونیکی (eSIM)</h1>
        <p className="text-gray-600">برای سفر بعدی خود بسته اینترنت تهیه کنید.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {esims.map(esim => (
          <button key={esim.name} onClick={() => openDialog(esim)} className="text-center group">
            <div className="p-6 bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center aspect-square">
              <span className="text-6xl mb-4">{esim.flag}</span>
              <h3 className="font-bold text-gray-800">{esim.name}</h3>
            </div>
          </button>
        ))}
      </div>
      
      <BuyESimDialog 
        isOpen={isDialogOpen}
        onClose={closeDialog}
        esimName={selectedESim.name}
        esimFlag={selectedESim.flag}
      />
    </div>
  );
};

export default ESimsPage;
