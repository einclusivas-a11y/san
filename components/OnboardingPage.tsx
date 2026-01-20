
import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-background-light dark:bg-background-dark">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="organic-shape bg-primary w-[300px] h-[300px] rounded-full -top-20 -left-20"></div>
        <div className="organic-shape bg-[#114b3d] w-[400px] h-[400px] rounded-full bottom-[-10%] right-[-10%]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[400px] h-screen flex flex-col bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden">
        <div className="flex flex-col w-full pt-12 px-6">
          <div className="flex justify-between items-center mb-6">
            <span className="material-symbols-outlined text-slate-400 cursor-pointer">arrow_back_ios</span>
            <div className="flex gap-1">
              <div className="h-1 w-8 bg-primary rounded-full"></div>
              <div className="h-1 w-8 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div className="h-1 w-8 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            </div>
            <span className="w-6"></span>
          </div>
        </div>

        <div className="flex-1 flex flex-col px-8">
          <div className="pt-8 pb-2">
            <h1 className="text-[40px] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
              Construyendo <span className="text-primary">Resiliencia</span> Comunitaria.
            </h1>
          </div>
          <div className="pt-4 pb-8">
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              Únete a tu red local de crédito mutuo en segundos. Simple. Seguro. Social.
            </p>
          </div>

          <div className="flex flex-col gap-4 py-4">
            <label className="flex flex-col w-full">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-widest pb-3">Número de Teléfono</p>
              <div className="relative">
                <input
                  className="form-input flex w-full rounded-xl text-slate-900 dark:text-white border-none bg-slate-100 dark:bg-[#1E2328] h-16 px-6 text-xl font-semibold"
                  placeholder="+34 000 000 000"
                  type="tel"
                />
              </div>
            </label>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center py-8 gap-4">
            <button className="flex flex-col items-center gap-3 group transition-all">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-[#1E2328] flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-4xl">fingerprint</span>
              </div>
              <span className="text-sm font-medium text-slate-400 text-center max-w-[150px]">Entra con Face ID o Huella</span>
            </button>
          </div>
        </div>

        <div className="p-8 pb-12">
          <button
            onClick={() => navigate('/auth')}
            className="flex w-full cursor-pointer items-center justify-center rounded-2xl h-16 px-5 bg-primary text-white text-lg font-extrabold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-transform">
            Continuar
          </button>
          <div className="text-center mt-6">
            <p className="text-sm text-slate-400">¿Nuevo en Ecosinuestra? <a className="text-primary font-bold" href="#">Descubre cómo funciona</a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
