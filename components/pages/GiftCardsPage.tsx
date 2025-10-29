import React, { useState } from 'react';
import BuyGiftCardDialog from '../dialogs/BuyGiftCardDialog';

const giftCards = [
  { name: 'Google Play', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Google_Play_logo.svg/1024px-Google_Play_logo.svg.png' },
  { name: 'iTunes', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/ITunes_logo.svg/1200px-ITunes_logo.svg.png' },
  { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png' },
  { name: 'Steam', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png' },
  { name: 'PlayStation', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/PlayStation_brand_logo.svg/1200px-PlayStation_brand_logo.svg.png' },
  { name: 'Xbox', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Xbox_one_logo.svg/1200px-Xbox_one_logo.svg.png' },
  { name: 'Netflix', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1200px-Netflix_2015_logo.svg.png' },
  { name: 'Spotify', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/512px-Spotify_logo_without_text.svg.png' },
];

const GiftCardsPage = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState({name: '', logo: ''});

    const openDialog = (card: {name: string, logo: string}) => {
        setSelectedCard(card);
        setIsDialogOpen(true);
    };

    const closeDialog = () => {
        setIsDialogOpen(false);
    };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">کارت‌های هدیه</h1>
        <p className="text-gray-600">گیفت کارت مورد نظر خود را انتخاب و خریداری کنید.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {giftCards.map(card => (
          <button key={card.name} onClick={() => openDialog(card)} className="text-center group">
            <div className="p-6 bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center aspect-square">
              <img src={card.logo} alt={card.name} className="h-16 w-auto object-contain mb-4" />
              <h3 className="font-bold text-gray-800">{card.name}</h3>
            </div>
          </button>
        ))}
      </div>
      
      <BuyGiftCardDialog 
        isOpen={isDialogOpen}
        onClose={closeDialog}
        cardName={selectedCard.name}
        cardLogo={selectedCard.logo}
      />
    </div>
  );
};

export default GiftCardsPage;
