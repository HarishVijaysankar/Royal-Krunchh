import React from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const FloatingWhatsApp = () => {
  const handleClick = () => {
    openWhatsApp(
      'Hello Royal Krunchh & Krunchh Raja, I am interested in bulk samosa and roll sheets supply. Please share your wholesale product catalog.'
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip on hover with Mascot */}
      <div className="hidden sm:flex items-center gap-2 mr-3 px-3.5 py-2 bg-brand-dark/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-amber-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        <img
          src="/images/mascot.png"
          alt="Krunchh Raja"
          className="w-7 h-7 rounded-full object-cover border border-amber-300 bg-white"
        />
        <div className="text-left leading-tight">
          <span className="block text-[10px] text-amber-300 font-extrabold uppercase">Krunchh Raja 👑</span>
          <span className="block text-xs font-bold text-white">Order on WhatsApp: 9843417540</span>
        </div>
      </div>

      <button
        onClick={handleClick}
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-300"
      >
        {/* Pulse effect */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>

        {/* Mascot Mini Badge on Button */}
        <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-md bg-white">
          <img src="/images/mascot.png" alt="Mascot" className="w-full h-full object-cover" />
        </span>

        {/* WhatsApp Icon SVG */}
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893 0-3.177-1.238-6.164-3.486-8.414z" />
        </svg>
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
