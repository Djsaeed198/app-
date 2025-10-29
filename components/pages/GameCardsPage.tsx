import React, { useState } from 'react';
import BuyGameCardDialog from '../dialogs/BuyGameCardDialog';

const gameCards = [
  { name: 'Steam', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png' },
  { name: 'PlayStation', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/PlayStation_brand_logo.svg/1200px-PlayStation_brand_logo.svg.png' },
  { name: 'Xbox', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Xbox_one_logo.svg/1200px-Xbox_one_logo.svg.png' },
  { name: 'Nintendo eShop', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Nintendo_eShop_logo.svg/1200px-Nintendo_eShop_logo.svg.png'},
  { name: 'Riot Points', logo: 'https://static.wikia.nocookie.net/leagueoflegends/images/0/00/Riot_Points_Icon.png/revision/latest?cb=20201121092211' },
  { name: 'Razer Gold', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9c/Razer_Gold_logo.svg/1200px-Razer_Gold_logo.svg.png' },
];

const GameCardsPage = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState({name: '', logo: ''});

  const openDialog = (card: {name: string, logo: string}) => {
      setSelectedCard(card);
      setIsDialogOpen(true);
  };

  const closeDialog = () => setIsDialogOpen(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">کارت‌های بازی</h1>
        <p className="text-gray-600">اعتبار حساب بازی خود را افزایش دهید.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {gameCards.map(card => (
          <button key={card.name} onClick={() => openDialog(card)} className="text-center group">
            <div className="p-6 bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center aspect-square">
              <img src={card.logo} alt={card.name} className="h-16 w-auto object-contain mb-4" />
              <h3 className="font-bold text-gray-800">{card.name}</h3>
            </div>
          </button>
        ))}
      </div>
      
      <BuyGameCardDialog 
        isOpen={isDialogOpen}
        onClose={closeDialog}
        cardName={selectedCard.name}
        cardLogo={selectedCard.logo}
      />
    </div>
  );
};

export default GameCardsPage;
