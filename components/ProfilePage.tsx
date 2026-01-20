import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import { useNavigate } from 'react-router-dom';

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto">
          <div className="text-slate-700 dark:text-white flex size-10 items-center justify-center rounded-full bg-slate-200 dark:bg-surface-dark">
            <span className="material-symbols-outlined">settings</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold">Mi Ecosistema</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/10 text-primary">
              <span className="material-symbols-outlined">ios_share</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto">
        <section className="p-4">
          <div className="flex w-full flex-col gap-6 items-center">
            <div className="flex gap-4 flex-col items-center relative">
              <div className="relative">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 ring-4 ring-primary/20"
                  style={{ backgroundImage: 'url("https://picsum.photos/seed/carlos/300/300")' }}
                ></div>
                <div className="absolute bottom-1 right-1 bg-primary h-6 w-6 rounded-full border-4 border-background-dark flex items-center justify-center">
                  <span className="material-symbols-outlined text-[12px] text-white">verified</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <p className="text-slate-900 dark:text-white text-2xl font-extrabold tracking-tight">
                  {user?.email?.split('@')[0] || 'Usuario'}
                </p>
                <p className="text-xs text-slate-500">{user?.email}</p>
                <p className="text-slate-500 dark:text-[#a1b5b0] text-sm font-medium">Permacultor & Desarrollador Web</p>
              </div>
            </div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 items-center justify-center rounded-xl h-12 px-4 bg-primary text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20">Editar Perfil</button>
              <button className="flex items-center justify-center rounded-xl h-12 w-12 bg-surface-dark border border-slate-800 text-white">
                <span className="material-symbols-outlined">qr_code_2</span>
              </button>
            </div>
          </div>
        </section>

        <section className="px-4 mb-6">
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl p-5">
            <div className="flex gap-6 justify-between items-end mb-2">
              <div>
                <p className="text-primary text-sm font-bold uppercase tracking-wider">Habilidades</p>
                <p className="text-slate-400 dark:text-[#a1b5b0] text-xs">Completa tu perfil para aumentar crédito</p>
              </div>
              <p className="text-primary text-xl font-extrabold">85%</p>
            </div>
            <div className="rounded-full bg-slate-200 dark:bg-[#3f504c] h-2.5 w-full overflow-hidden">
              <div className="h-full rounded-full bg-primary" style={{ width: '85%' }}></div>
            </div>
          </div>
        </section>

        <section className="px-4 mb-6">
          <h3 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest px-1 mb-3 opacity-60">Estadísticas</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl p-5 bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 shadow-sm">
              <p className="text-slate-500 text-[10px] font-bold uppercase">Liquidez</p>
              <p className="text-slate-900 dark:text-white text-3xl font-extrabold">0.85</p>
              <p className="text-emerald-500 text-xs font-bold">+5%</p>
            </div>
            <div className="rounded-2xl p-5 bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 shadow-sm">
              <p className="text-slate-500 text-[10px] font-bold uppercase">Balance ECO</p>
              <p className="text-slate-900 dark:text-white text-2xl font-extrabold">+1,240</p>
              <p className="text-emerald-500 text-[10px] font-medium">+120 hoy</p>
            </div>
          </div>
        </section>

        <section className="px-4 mb-6">
          <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
            <p className="text-slate-400 text-[10px] font-bold uppercase mb-3 tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-xs">auto_fix_high</span> Mis Habilidades
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full text-xs font-bold">Diseño Permacultura</span>
              <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full text-xs font-bold">Desarrollo Web</span>
            </div>
          </div>
        </section>

        <section className="px-4 mb-6">
          <button
            onClick={handleLogout}
            className="w-full rounded-xl bg-red-500/10 text-red-500 font-bold py-3 hover:bg-red-500/20 transition-all border border-red-500/20"
          >
            Cerrar Sesión
          </button>
        </section>
      </main>
    </div>
  );
};

export default ProfilePage;
