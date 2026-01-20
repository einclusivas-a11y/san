
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 px-6 pb-8 pt-3 z-40">
      <div className="max-w-md mx-auto flex justify-between items-center relative">
        <Link to="/" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/') ? 'text-primary' : 'text-slate-400'}`}>
          <span className={`material-symbols-outlined ${isActive('/') ? 'font-variation-fill' : ''}`}>home</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Inicio</span>
        </Link>
        <Link to="/market" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/market') ? 'text-primary' : 'text-slate-400'}`}>
          <span className={`material-symbols-outlined ${isActive('/market') ? 'font-variation-fill' : ''}`}>explore</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Mercado</span>
        </Link>
        <div className="flex flex-col items-center justify-center -mt-10">
          <button 
            onClick={() => navigate('/market')} 
            className="size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 flex items-center justify-center border-4 border-background-light dark:border-background-dark hover:scale-105 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">map</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Mapa</span>
        </button>
        <Link to="/profile" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-slate-400'}`}>
          <span className={`material-symbols-outlined ${isActive('/profile') ? 'font-variation-fill' : ''}`}>person</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Perfil</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;
