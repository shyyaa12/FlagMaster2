
import React, { useState } from 'react';
import { Country, Region } from '../types';

interface Props {
  countries: Country[];
  region: Region;
  onBack: () => void;
  onPlay: () => void;
}

const regionIcons: Record<string, string> = {
  [Region.ASIA]: '🌏',
  [Region.EUROPE]: '🇪🇺',
  [Region.AMERICA]: '🌎',
  [Region.ASEAN]: '🎋',
  [Region.WORLD]: '🌍',
};

const StudyMode: React.FC<Props> = ({ countries, region, onBack, onPlay }) => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  return (
    <div className="flex flex-col min-h-screen bg-white animate-slideInRight">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md p-6 border-b border-sky-100 flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-sky-50">
            <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="ml-2 flex items-center">
            <span className="text-2xl mr-2">{regionIcons[region] || '🏳️'}</span>
            <div>
              <h2 className="text-xl font-game font-bold text-sky-800 leading-tight">{region}</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{countries.length} Negara</p>
            </div>
          </div>
        </div>
        <button 
          onClick={onPlay}
          className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 px-6 py-2 rounded-full font-game font-bold shadow-md transition-all active:scale-95"
        >
          PLAY
        </button>
      </div>

      {/* List */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-1 gap-3">
          {countries.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedCountry(c)}
              className="flex items-center p-4 bg-sky-50 rounded-2xl hover:bg-sky-100 transition-colors border border-transparent hover:border-sky-200"
            >
              <div className="w-12 h-8 mr-4 bg-white p-1 rounded-lg shadow-sm">
                <img
                  src={`https://flagcdn.com/w80/${c.code.toLowerCase()}.png`}
                  alt={c.name}
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-800">{c.name}</h3>
                <p className="text-xs text-slate-500">Ibu kota: {c.capital}</p>
              </div>
              <svg className="ml-auto w-5 h-5 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedCountry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-scaleIn">
            <div className="h-32 bg-sky-500 flex items-center justify-center">
              <div className="w-24 h-16 bg-white rounded-xl shadow-md p-2">
                <img
                  src={`https://flagcdn.com/w160/${selectedCountry.code.toLowerCase()}.png`}
                  alt={selectedCountry.name}
                  className="w-full h-full object-contain rounded"
                />
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-3xl font-game font-bold text-sky-800 mb-2">{selectedCountry.name}</h3>
              <div className="flex items-center text-slate-500 mb-6">
                <span className="mr-2">📍</span>
                <span className="font-semibold">Ibu kota: {selectedCountry.capital}</span>
              </div>
              <div className="bg-sky-50 p-4 rounded-2xl text-slate-700 leading-relaxed mb-8">
                {selectedCountry.info}
              </div>
              <button
                onClick={() => setSelectedCountry(null)}
                className="w-full py-4 bg-sky-100 text-sky-700 font-bold rounded-2xl hover:bg-sky-200 transition-colors"
              >
                TUTUP
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyMode;
