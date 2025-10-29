import React, { useState } from 'react';
import BuyVPNDialog from '../dialogs/BuyVPNDialog';

const vpnServices = [
    { name: 'DiacoVPN', logo: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', slogan: 'امنیت و سرعت بی‌نظیر' },
];

const VPNPage = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedVPN, setSelectedVPN] = useState({ name: '', logo: '' });
    
    const openDialog = (vpn: { name: string; logo: string }) => {
        setSelectedVPN(vpn);
        setIsDialogOpen(true);
    }
    
    const closeDialog = () => setIsDialogOpen(false);
    
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">سرویس VPN</h1>
        <p className="text-gray-600">با سرویس VPN دیاکو، به اینترنت آزاد و امن متصل شوید.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vpnServices.map(vpn => (
            <div key={vpn.name} className="glass-card p-8 shadow-xl border-none flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center glow-effect">
                     <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d={vpn.logo}></path>
                    </svg>
                </div>
                <div className="flex-1 text-center md:text-right">
                    <h2 className="text-3xl font-bold text-gray-800">{vpn.name}</h2>
                    <p className="text-gray-600 mt-2">{vpn.slogan}</p>
                </div>
                <button onClick={() => openDialog(vpn)} className="mt-4 md:mt-0 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-shadow glow-effect">
                    خرید اشتراک
                </button>
            </div>
        ))}
      </div>
      
       <BuyVPNDialog
            isOpen={isDialogOpen}
            onClose={closeDialog}
            vpnName={selectedVPN.name}
            vpnLogo={selectedVPN.logo}
        />
    </div>
  );
};

export default VPNPage;
