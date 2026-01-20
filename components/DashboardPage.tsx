
import React from 'react';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen pb-32">
      <header className="sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/user1/100/100" 
              alt="Profile"
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-primary font-bold">Comunidad</p>
            <h1 className="text-lg font-bold leading-none">Ecosinuestra</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
          </button>
          <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">search</span>
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto">
        <section className="px-4 py-6">
          <div className="flex flex-col gap-1 mb-6">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Saldo Actual</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight">12.5</span>
              <span className="text-xl font-semibold text-primary">Horas</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <span className="material-symbols-outlined text-[14px] mr-1">trending_up</span>
                +2.4%
              </span>
              <span className="text-xs text-slate-500">vs mes anterior</span>
            </div>
          </div>

          <div className="wrapped-gradient rounded-xl p-6 relative overflow-hidden shadow-2xl shadow-primary/20">
            <div className="relative z-10">
              <h3 className="text-white text-xl font-bold mb-1">Tu Impacto</h3>
              <p className="text-white/70 text-sm mb-6">Has contribuido más que el 85% de tu nodo local.</p>
              
              <div className="flex items-end justify-between h-32 gap-3 mb-4">
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-white/10 rounded-t-lg relative" style={{height: '40%'}}>
                    <div className="absolute inset-0 bg-primary/40 rounded-t-lg"></div>
                  </div>
                  <span className="text-[10px] font-bold text-white/60 uppercase">Recibido</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-white/20 rounded-t-lg relative" style={{height: '90%'}}>
                    <div className="absolute inset-0 bg-primary rounded-t-lg"></div>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2">
                      <span className="material-symbols-outlined text-white text-[16px]">volunteer_activism</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase">Dado</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-white/10 rounded-t-lg relative" style={{height: '65%'}}>
                    <div className="absolute inset-0 bg-primary/40 rounded-t-lg"></div>
                  </div>
                  <span className="text-[10px] font-bold text-white/60 uppercase">Neto</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-xs text-white/80 font-medium">Flujo 30 Días</span>
                <span className="text-xs font-bold text-white px-2 py-1 rounded bg-white/10 cursor-pointer">Ver Reporte</span>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-emerald-400/10 rounded-full blur-3xl"></div>
          </div>
        </section>

        <section className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold tracking-tight">Descubrimiento</h3>
            <button className="text-primary text-sm font-bold">Filtrar</button>
          </div>
          
          <div className="space-y-4">
            <div className="glass-card rounded-xl p-4 flex gap-4 border-l-4 border-l-rose-500/50">
              <div className="size-12 shrink-0 rounded-lg overflow-hidden bg-slate-800">
                <img alt="Marta" className="w-full h-full object-cover" src="https://picsum.photos/seed/marta/100/100"/>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm">Marta <span className="text-slate-500 font-normal">necesita ayuda</span></h4>
                  <span className="bg-rose-500/10 text-rose-500 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Urgente</span>
                </div>
                <p className="text-sm text-slate-400 mb-3">Necesita ayuda con jardinería y limpieza de maleza para su huerto orgánico.</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    <span className="text-xs font-bold">2 Horas</span>
                  </div>
                  <button className="bg-primary/20 hover:bg-primary/30 text-primary text-xs font-bold px-4 py-1.5 rounded-lg transition-colors">Ofrecer Ayuda</button>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-4 flex gap-4 border-l-4 border-l-primary/50">
              <div className="size-12 shrink-0 rounded-lg overflow-hidden bg-slate-800">
                <img alt="Pedro" className="w-full h-full object-cover" src="https://picsum.photos/seed/pedro/100/100"/>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm">Pedro <span className="text-slate-500 font-normal">ofrece</span></h4>
                  <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Habilidad</span>
                </div>
                <p className="text-sm text-slate-400 mb-3">Carpintería y mantenimiento de herramientas. Equipo profesional disponible.</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-slate-400">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    <span className="text-xs font-bold">a 0.8km</span>
                  </div>
                  <button className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors shadow-lg shadow-primary/20">Solicitar</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Payment Button */}
      <div className="fixed bottom-28 right-6 z-30 flex flex-col items-end gap-2">
        <button className="size-[64px] bg-primary rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform group">
          <span className="material-symbols-outlined text-[32px] group-hover:rotate-180 transition-transform duration-500">sync_alt</span>
        </button>
        <div className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-primary/20 shadow-lg">
          <span className="text-primary dark:text-emerald-400 text-[11px] font-black whitespace-nowrap uppercase tracking-tighter">Pagar/Transferir</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
