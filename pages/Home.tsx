
import React from 'react';
import { Link } from 'react-router-dom';
import { AppRoute } from '../types';
import { IMAGES, PILLARS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 flex flex-col gap-8">
              <div className="animate-fade-in">
                <span className="script-accent text-primary text-2xl mb-2 block opacity-80">Estratégia & Resultados</span>
                <h1 className="text-black dark:text-white text-5xl lg:text-7xl font-black leading-[1.1] editorial-text">
                  Comunicação Estratégica para <span className="text-primary italic">Crescimento</span> Real.
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-lg font-light">
                Unimos estética, estratégia e vendas para transformar redes sociais em canais de posicionamento e conversão intencional.
              </p>
              <div>
                <Link
                  to={AppRoute.SERVICES}
                  className="group inline-flex items-center gap-3 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-xl active:scale-95"
                >
                  Saiba como trabalhamos
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 animate-fade-in-right">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/10 rounded-xl -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
                <div className="relative aspect-[4/5] bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden shadow-2xl border-4 border-white dark:border-gray-900">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
                    style={{ backgroundImage: `url('${IMAGES.hero}')` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Social Media Section */}
      <section className="bg-brand-gray dark:bg-background-dark/50 py-24 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] max-w-md mx-auto">
                <img 
                  src={IMAGES.about} 
                  alt="Gestão de Redes Sociais" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-background-dark p-6 rounded-xl shadow-xl hidden md:block border border-gray-100 dark:border-gray-800">
                <div className="text-primary font-script text-4xl">Estratégia Digital</div>
              </div>
            </div>
            
            <div className="flex flex-col gap-8 order-1 lg:order-2">
              <div className="flex flex-col gap-2">
                <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Posicionamento</span>
                <h2 className="text-black dark:text-white text-4xl lg:text-5xl font-black editorial-text leading-tight">
                  Por que um <br /><span className="text-primary italic">Social Media?</span>
                </h2>
              </div>
              
              <div className="flex flex-col gap-6">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-light border-l-4 border-primary pl-6">
                  Escolher um gestor de redes sociais garante que a comunicação da sua marca seja estratégica e profissional.
                </p>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-lg">
                  Um social media ajuda a aumentar a visibilidade, atrair novos clientes, criar conteúdo de qualidade e fortalecer o relacionamento com o público, trazendo mais resultados e credibilidade para o seu negócio.
                </p>
              </div>

              <div className="mt-4">
                <Link
                  to={AppRoute.CONTACT}
                  className="text-primary font-bold uppercase tracking-widest text-xs flex items-center gap-2 group"
                >
                  Comece agora
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col gap-16">
            <div className="max-w-2xl">
              <h3 className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Como trabalhamos</h3>
              <h2 className="text-black dark:text-white text-4xl lg:text-5xl font-black leading-tight editorial-text">
                Marketing eficiente nasce da combinação entre estratégia e intenção.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {PILLARS.map((pillar) => (
                <div key={pillar.id} className="flex flex-col gap-6 group">
                  <div className="w-full aspect-square overflow-hidden rounded-xl shadow-lg">
                    <div 
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                      style={{ backgroundImage: `url('${pillar.imageUrl}')` }}
                    ></div>
                  </div>
                  <div>
                    <h4 className="text-black dark:text-white text-xl font-bold mb-2">{pillar.title}</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{pillar.description}</p>
                    <div className="mt-4 w-10 h-[2px] bg-primary group-hover:w-20 transition-all duration-300"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white dark:bg-background-dark">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-black dark:text-white text-4xl lg:text-5xl font-black mb-8 editorial-text">Pronta para elevar o patamar comercial da sua marca?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg">Estamos disponíveis para marcas que buscam clareza, consistência e lucro através da comunicação estratégica.</p>
          <a
            href="https://wa.me/351920035218"
            target="_blank"
            rel="noreferrer"
            className="bg-primary text-white px-12 py-5 rounded-full font-bold uppercase text-xs tracking-widest hover:scale-105 transition-transform shadow-xl shadow-primary/30 inline-block active:scale-95"
          >
            Fale com a nossa Estrategista
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
