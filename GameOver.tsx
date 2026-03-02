
import React from 'react';

interface Props {
  score: number;
  onBack: () => void;
  onRestart: () => void;
}

const GameOver: React.FC<Props> = ({ score, onBack, onRestart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fadeIn">
      <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden border-8 border-sky-100 p-8 transform rotate-1">
        <div className="text-8xl mb-6">🏆</div>
        <h2 className="text-4xl font-game font-bold text-sky-800 mb-2">Hebat!</h2>
        <p className="text-slate-500 mb-8">Kamu telah mencocokkan semua bendera!</p>
        
        <div className="bg-sky-50 p-6 rounded-3xl mb-10 border-b-4 border-sky-200">
          <p className="text-sky-500 font-game text-xl uppercase mb-1">Skor Akhir</p>
          <p className="text-6xl font-game font-bold text-sky-600">{score}</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={onRestart}
            className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-white font-game text-xl rounded-2xl shadow-xl transition-all active:scale-95"
          >
            MAIN LAGI
          </button>
          <button 
            onClick={onBack}
            className="w-full py-4 bg-white hover:bg-sky-50 text-sky-500 font-game text-xl rounded-2xl border-2 border-sky-100 transition-all active:scale-95"
          >
            MENU UTAMA
          </button>
        </div>
      </div>
      
      <p className="mt-12 text-slate-400 font-semibold animate-pulse">Flag Master v1.0</p>
    </div>
  );
};

export default GameOver;
