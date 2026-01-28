
import React from 'react';
import { Link } from 'react-router-dom';
import { LogoIcon } from '../constants';
import { AppRoute } from '../types';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-gray dark:bg-background-dark py-12 border-t border-gray-100 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center gap-3 text-primary">
            <div className="size-5">
              <LogoIcon />
            </div>
            <h2 className="text-black dark:text-white text-lg font-black tracking-tighter uppercase font-display">VITTAL MIDIA</h2>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <Link 
              to={AppRoute.PRIVACY_POLICY} 
              className="text-gray-500 hover:text-primary text-[10px] uppercase tracking-widest font-bold transition-colors"
            >
              Política de Privacidade
            </Link>
            <Link 
              to={AppRoute.COOKIES} 
              className="text-gray-500 hover:text-primary text-[10px] uppercase tracking-widest font-bold transition-colors"
            >
              Política de Cookies
            </Link>
          </nav>

          <div className="text-gray-400 text-[10px] uppercase tracking-[0.2em] text-center font-body">
            © 2026 Vittal Midia. Desenvolvido por Vitória Castro
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
