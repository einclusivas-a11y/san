
import React, { useState } from 'react';

const MarketPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Offers' | 'Needs'>('Offers');

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full bg-primary/20">
            <img 
              className="bg-center bg-no-repeat aspect-square bg-cover size-full" 
              src="https://picsum.photos/seed/market/100/100" 
              alt="Community"
            />
          </div>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Directorio</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-transparent text-gray-900 dark:text-white">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </div>
        
        <div className="px-4 py-2">
          <label className="flex flex-col min-w-40 h-11 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full bg-gray-100 dark:bg-[#1d2523]">
              <div className="text-gray-500 dark:text-[#a1b5b0] flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-[#a1b5b0] px-3 text-base font-normal" placeholder="Buscar servicios..."/>
              <div className="text-gray-500 dark:text-[#a1b5b0] flex items-center justify-center pr-4">
                <span className="material-symbols-outlined text-sm">tune</span>
              </div>
            </div>
          </label>
        </div>

        <div className="flex gap-2 px-4 py-3 overflow-x-auto hide-scrollbar">
          <div className="flex h-8 shrink-0 items-center justify-center rounded-full bg-primary text-white px-4">
            <p className="text-sm font-semibold">Categorías</p>
          </div>
          {['Jardinería', 'Reparaciones', 'Comida', 'Tecnología'].map(cat => (
            <div key={cat} className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-100 dark:bg-[#1d2523] px-4 text-gray-700 dark:text-[#a1b5b0]">
              <span className="material-symbols-outlined text-sm">potted_plant</span>
              <p className="text-sm font-medium">{cat}</p>
            </div>
          ))}
        </div>

        <div className="flex px-4 pb-4">
          <div className="flex h-10 flex-1 items-center justify-center rounded-xl bg-gray-100 dark:bg-[#1d2523] p-1">
            <button 
              onClick={() => setActiveTab('Offers')}
              className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-bold transition-all ${activeTab === 'Offers' ? 'bg-white dark:bg-[#0e1215] shadow-sm text-primary' : 'text-gray-500 dark:text-[#a1b5b0]'}`}>
              Ofertas
            </button>
            <button 
              onClick={() => setActiveTab('Needs')}
              className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-bold transition-all ${activeTab === 'Needs' ? 'bg-white dark:bg-[#0e1215] shadow-sm text-primary' : 'text-gray-500 dark:text-[#a1b5b0]'}`}>
              Necesidades
            </button>
          </div>
        </div>
      </header>

      <main className="pt-2 max-w-md mx-auto">
        {activeTab === 'Offers' ? (
          <div className="px-4 py-2 space-y-4">
            <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1d2523] shadow-sm">
              <div className="relative w-full aspect-[2/1] bg-center bg-no-repeat bg-cover" style={{backgroundImage: 'url("https://picsum.photos/seed/bakery/800/400")'}}>
                <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-accent-green/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-white animate-pulse"></span>
                  Servicio Disponible
                </div>
              </div>
              <div className="flex flex-col gap-2 p-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-gray-900 dark:text-white text-lg font-bold tracking-tight">Pan de Masa Madre</h3>
                  <div className="flex flex-col items-end">
                    <span className="text-primary font-black text-xl leading-none">0.5 <span className="text-xs font-medium uppercase text-gray-500 dark:text-[#a1b5b0]">Horas</span></span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-[#a1b5b0] text-sm">Recién horneado con masa madre de 5 años. Sin aditivos, solo sal, agua y harina orgánica.</p>
                <div className="mt-2 flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-3">
                  <div className="flex items-center gap-2">
                    <img className="size-8 rounded-full object-cover" src="https://picsum.photos/seed/marta/100/100" alt="Marta" />
                    <p className="text-xs font-bold text-gray-900 dark:text-white">Marta S.</p>
                  </div>
                  <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">Solicitar</button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-4 py-2 space-y-4">
            <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1d2523] shadow-sm">
              <div className="flex flex-col gap-2 p-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-red/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-red mb-1">
                      <span className="material-symbols-outlined text-[12px]">priority_high</span>
                      Necesidad Urgente
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-lg font-bold tracking-tight">Reparación de Fuga</h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-primary font-black text-xl leading-none">2.0 <span className="text-xs font-medium uppercase text-gray-500 dark:text-[#a1b5b0]">Horas</span></span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-[#a1b5b0] text-sm">Fuga de agua bajo el fregadero. Necesito a alguien con herramientas básicas de fontanería.</p>
                <div className="mt-2 flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-3">
                  <div className="flex items-center gap-2">
                    <img className="size-8 rounded-full object-cover" src="https://picsum.photos/seed/jorge/100/100" alt="Jorge" />
                    <p className="text-xs font-bold text-gray-900 dark:text-white">Jorge M.</p>
                  </div>
                  <button className="bg-accent-red text-white px-4 py-2 rounded-lg text-sm font-bold">Puedo Ayudar</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MarketPage;
