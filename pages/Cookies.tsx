
import React from 'react';
import { Link } from 'react-router-dom';
import { AppRoute } from '../types';

const Cookies: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24 animate-fade-in">
      <Link to={AppRoute.HOME} className="text-primary flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-12 hover:-translate-x-1 transition-transform">
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        Voltar para o Início
      </Link>
      
      <h1 className="text-4xl md:text-5xl font-black mb-8 editorial-text text-black dark:text-white uppercase">
        Política de <span className="text-primary italic">Cookies</span>
      </h1>
      
      <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed space-y-6 font-light">
        <p>
          Na Vittal Midia, utilizamos cookies para garantir que o nosso website funcione de forma eficiente e para proporcionar a melhor experiência possível aos nossos visitantes.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">O que são Cookies?</h2>
          <p>Cookies são pequenos ficheiros de texto que são armazenados no seu computador ou dispositivo móvel quando visita um website. Eles ajudam o site a reconhecer o seu dispositivo e a lembrar informações sobre a sua visita, como as suas preferências.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">Como os utilizamos?</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Essenciais:</strong> Necessários para o funcionamento básico do site.</li>
            <li><strong>Analíticos:</strong> Para entender como os visitantes interagem com o site, ajudando-nos a melhorar o conteúdo e a estética.</li>
            <li><strong>Funcionais:</strong> Para lembrar escolhas que faz, como o idioma ou as configurações de visualização.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">Controlo de Cookies</h2>
          <p>Pode gerir as suas preferências de cookies através das configurações do seu navegador. Note que a desativação de certos cookies pode afetar a funcionalidade do website.</p>
        </section>
      </div>
    </div>
  );
};

export default Cookies;
