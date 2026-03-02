
import React from 'react';
import { Region } from '../types';
import asia_avif from '../assets/asia.avif';
import eropa_jpg from '../assets/eropa.jpg';
import Asean_avif from '../assets/Asean.avif';
import amerika_avif from '../assets/amerika.avif';
import world_jpg from '../assets/world.jpg';

interface Props {
  onSelect: (region: Region) => void;
  onBack: () => void;
}

const RegionSelector: React.FC<Props> = ({ onSelect, onBack }) => {
  const regions = [
    { id: Region.ASIA, label: 'Asia', icon: '🌏', color: 'bg-yellow-400' },
    { id: Region.EUROPE, label: 'Eropa', icon: '🏰', color: 'bg-blue-400' },
    { id: Region.AMERICA, label: 'Amerika', icon: '🗽', color: 'bg-red-400' },
    { id: Region.ASEAN, label: 'ASEAN', icon: '🎋', color: 'bg-emerald-400' },
    { id: Region.WORLD, label: 'Dunia', icon: '🌍', color: 'bg-indigo-400' },
  ];
const regionImages: Record<string, string> = {
  [Region.ASIA]: asia_avif,
  [Region.EUROPE]: eropa_jpg,
  [Region.AMERICA]: amerika_avif,
  [Region.ASEAN]: Asean_avif,
  [Region.WORLD]: world_jpg,
  
};
  
  return (
    <div className="flex flex-col min-h-screen p-6 animate-slideInRight">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-sky-100">
          <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="ml-2 text-2xl font-game font-bold text-sky-800">Pilih Region</h2>
      </div>

       <div className="relative mb-6 w-full h-36 bg-gradient-to-r from-sky-200 to-blue-300 rounded-3xl shadow-inner flex items-center justify-center">
        <p className="text-center px-4 font-semibold text-white">
           Ketuk region yang ingin kamu pelajari benderanya
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {regions.map((reg) => (
         <button
            key={reg.id}
            onClick={() => onSelect(reg.id)}
            className="relative rounded-2xl overflow-hidden shadow-lg transition-all hover:scale-[1.02]"
>
            <img
               src={regionImages[reg.id]}
                alt={reg.label}
               className="w-full h-40 object-cover"
            />

          <div className="absolute top-0 left-0 right-0 bg-black/40 text-white text-center py-2 font-bold">
             {reg.label}
          </div>
        </button>
        ))}
      </div>
    </div>
  );
};

export default RegionSelector;
