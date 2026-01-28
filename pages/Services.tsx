
import React from 'react';
import { PACKAGES } from '../constants';
import { Link } from 'react-router-dom';
import { AppRoute } from '../types';

const Services: React.FC = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-16">
      {/* Page Heading */}
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-primary text-5xl md:text-6xl font-black mb-4 font-display editorial-text">Nossos Serviços</h2>
        <p className="script-accent text-[#9a4c57] dark:text-[#d48c96] text-3xl md:text-4xl max-w-2xl mx-auto">
          Estratégia premium e estética feminina para elevar sua marca no digital.
        </p>
      </div>

      {/* Pricing Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-24">
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`flex flex-col p-8 rounded-2xl border transition-all duration-300 group relative ${
              pkg.isFeatured
                ? 'border-2 border-primary bg-white dark:bg-[#36161b] shadow-2xl scale-105 z-10'
                : 'border-[#e7cfd3] bg-white dark:bg-[#2d161a] dark:border-[#3d2428] shadow-sm hover:shadow-xl'
            }`}
          >
            {pkg.isFeatured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-full uppercase shadow-lg shadow-primary/30">
                Mais Completo
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-black dark:text-white text-lg font-bold tracking-widest mb-2 uppercase font-display">
                {pkg.name}
              </h3>
              <div className="flex items-baseline gap-1">
                <span className="text-primary text-4xl font-black">{pkg.price}</span>
                <span className="text-gray-500 text-sm font-medium">/mensal</span>
              </div>
            </div>
            <ul className="flex-grow space-y-4 mb-8">
              {pkg.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 font-body text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-primary text-lg">
                    {pkg.isFeatured ? 'verified' : 'done'}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/351920035218"
              target="_blank"
              rel="noreferrer"
              className={`w-full py-4 rounded-lg font-bold text-sm text-center transition-all ${
                pkg.isFeatured
                  ? 'bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20'
                  : 'bg-[#f3e7e9] dark:bg-[#3d2428] text-primary dark:text-[#ffcbd3] hover:bg-primary hover:text-white'
              }`}
            >
              Solicitar Orçamento
            </a>
          </div>
        ))}
      </div>

      {/* Benefits Header */}
      <div className="mb-12">
        <h2 className="text-black dark:text-white text-3xl font-bold tracking-tight font-display">Diferenciais Vittal Midia</h2>
        <div className="w-20 h-1 bg-primary mt-2"></div>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            icon: 'branding_watermark', 
            title: 'Posicionamento de Marca', 
            desc: 'Conteúdo milimetricamente alinhado à essência e aos valores da sua marca.' 
          },
          { 
            icon: 'handshake', 
            title: 'Parceria e Transparência', 
            desc: 'Relacionamento próximo e clareza total em todos os processos da agência.' 
          },
          { 
            icon: 'lightbulb', 
            title: 'Estratégia Primeiro', 
            desc: 'Análise e planejamento rigoroso antes de qualquer execução ou postagem.' 
          },
          { 
            icon: 'trending_up', 
            title: 'Intenção de Venda', 
            desc: 'Comunicação estratégica desenhada para converter desejo em faturamento real.' 
          }
        ].map((benefit, idx) => (
          <div key={idx} className="flex flex-col gap-4 p-8 rounded-xl border border-[#e7cfd3] dark:border-[#3d2428] bg-background-light dark:bg-[#2d161a] hover:border-primary/50 transition-colors">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[32px]">{benefit.icon}</span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-black dark:text-white text-lg font-bold font-display leading-snug">{benefit.title}</h3>
              <p className="font-body text-[#9a4c57] dark:text-[#d48c96] text-sm leading-relaxed">
                {benefit.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
