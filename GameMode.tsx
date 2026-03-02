
import React, { useState, useEffect, useCallback } from 'react';
import { Country, Region, Card } from '../types';

interface Props {
  countries: Country[];
  region: Region;
  onBack: () => void;
  onEnd: (score: number) => void;
}

const regionIcons: Record<string, string> = {
  [Region.ASIA]: '🌏',
  [Region.EUROPE]: '🇪🇺',
  [Region.AMERICA]: '🌎',
  [Region.ASEAN]: '🎋',
  [Region.WORLD]: '🌍',
};

const GameMode: React.FC<Props> = ({ countries, region, onBack, onEnd }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [consecutiveMatch, setConsecutiveMatch] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [guessingCountry, setGuessingCountry] = useState<Country | null>(null);
  const [guessInput, setGuessInput] = useState('');
  const [pendingMatch, setPendingMatch] = useState<number[] | null>(null);

  // Initialize Game
  useEffect(() => {
    // Determine card count: 20 or 30
    const totalCardsNeeded = countries.length >= 15 ? 30 : 20;
    const uniqueCountriesCount = totalCardsNeeded / 2;
    
    // Pick unique random countries from the region
    const shuffled = [...countries].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, uniqueCountriesCount);
    
    // Duplicate and shuffle cards
    const gameCards: Card[] = [...selected, ...selected]
      .sort(() => 0.5 - Math.random())
      .map((c, index) => ({
        id: `${index}-${c.name}`,
        country: c,
        isFlipped: false,
        isMatched: false
      }));

    setCards(gameCards);
  }, [countries]);

  const handleCardClick = (index: number) => {
    if (isProcessing || cards[index].isFlipped || cards[index].isMatched || flippedCards.length === 2) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

     if (newFlipped.length === 2) {
      setIsProcessing(true);
      const [firstIndex, secondIndex] = newFlipped;
      
       if (newCards[firstIndex].country.name === newCards[secondIndex].country.name) {
  // MATCH → tunggu tebakan dulu
  setGuessingCountry(newCards[firstIndex].country);
  setPendingMatch([firstIndex, secondIndex]);
} else {
  // NO MATCH
  setTimeout(() => {
    const resetCards = [...newCards];
    resetCards[firstIndex].isFlipped = false;
    resetCards[secondIndex].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
          setConsecutiveMatch(false);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  const checkAnswer = () => {
  if (!guessingCountry || !pendingMatch) return;

  const isCorrect =
    guessInput.trim().toLowerCase() ===
    guessingCountry.name.toLowerCase();

  const newCards = [...cards];

  const [firstIndex, secondIndex] = pendingMatch;

  if (isCorrect) {
    // Kalau benar → jadi matched
    newCards[firstIndex].isMatched = true;
    newCards[secondIndex].isMatched = true;

    const pointsToAdd = consecutiveMatch ? 40 : 20;
    setScore(prev => prev + pointsToAdd);
    setConsecutiveMatch(true);

    const finalScore = score + pointsToAdd;
  setScore(finalScore);

    if (newCards.every(c => c.isMatched)) {
      onEnd(finalScore);
    }
  } else {
    // Kalau salah → flip balik
    newCards[firstIndex].isFlipped = false;
    newCards[secondIndex].isFlipped = false;
    setConsecutiveMatch(false);
  }

  setCards(newCards);
  setFlippedCards([]);
  setGuessingCountry(null);
  setPendingMatch(null);
  setGuessInput('');
  setIsProcessing(false);
};

  const gridCols = cards.length === 30 ? 'grid-cols-5' : 'grid-cols-4';

  return (
    <div className="flex flex-col min-h-screen p-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pt-2">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-sky-100">
            <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-2xl ml-1">{regionIcons[region] || '🏳️'}</span>
        </div>
        <div className="bg-white px-6 py-2 rounded-2xl shadow-md border-b-4 border-sky-100 flex items-center">
          <span className="text-sky-500 font-game font-bold text-xl mr-2">SCORE:</span>
          <span className="text-sky-800 font-game font-bold text-2xl">{score}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className={`grid ${gridCols} gap-2 flex-1 items-center justify-center py-2`}>
        {cards.map((card, idx) => (
          <div 
            key={card.id} 
            className="aspect-square perspective-1000 cursor-pointer"
            onClick={() => handleCardClick(idx)}
          >
            <div className={`relative w-full h-full card-inner ${card.isFlipped ? 'card-flipped' : ''}`}>
              {/* Back of card (Hidden) */}
              <div className="card-front bg-sky-500 rounded-lg flex items-center justify-center border-2 border-white shadow-md">
                <span className="text-white text-2xl opacity-50 font-game">?</span>
              </div>
              {/* Front of card (Flag) */}
              <div className={`card-back ${card.isMatched ? 'opacity-40 grayscale-[0.5]' : ''} bg-white rounded-lg flex items-center justify-center border-2 border-sky-400 shadow-md`}>
                <img
                  src={"https://flagcdn.com/w320/" + card.country.code.toLowerCase() + ".png"}
                  alt={card.country.name}
                  className="w-16 h-12 sm:w-24 sm:h-16 object-cover rounded-md shadow-sm"
              />
              </div>
            </div>
          </div>
        ))}
      </div>

      {guessingCountry && (
  <div className="mt-4 flex flex-col items-center gap-3 bg-white p-4 rounded-xl shadow-md border border-sky-200">
    <p className="text-sky-700 font-bold text-lg">
      What's the country's name?
    </p>

    <input
      type="text"
      value={guessInput}
      onChange={(e) => setGuessInput(e.target.value)}
      placeholder="Masukkan nama negara..."
      className="px-4 py-2 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 text-center"
    />

    <button
      onClick={checkAnswer}
      className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-lg font-bold shadow"
    >
      Submit
    </button>
  </div>
)}

      <div className="text-center py-4">
        <p className="text-xs font-bold text-sky-300 uppercase tracking-widest flex items-center justify-center">
          {regionIcons[region]} <span className="mx-2">{region}</span> {regionIcons[region]}
        </p>
      </div>
    </div>
  );
};

export default GameMode;
