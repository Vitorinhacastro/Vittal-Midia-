
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogoIcon } from '../constants';
import { AppRoute } from '../types';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', path: AppRoute.HOME },
    { label: 'Serviços', path: AppRoute.SERVICES },
    { label: 'Contacto', path: AppRoute.CONTACT },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 h-16 shadow-sm' 
          : 'bg-white/0 h-20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-full">
        <Link to={AppRoute.HOME} className="flex items-center gap-3 text-primary group">
          <div className="size-6 transform group-hover:scale-110 transition-transform">
            <LogoIcon />
          </div>
          <h2 className="text-black dark:text-white text-xl font-extrabold tracking-tighter uppercase font-display">
            Vittal Midia
          </h2>
        </Link>

        <nav className="hidden md:flex flex-1 justify-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-primary ${
                isActive(link.path) ? 'text-primary' : 'text-gray-400'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/351920035218"
            target="_blank"
            rel="noreferrer"
            className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-full h-10 px-6 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
