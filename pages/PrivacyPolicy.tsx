
import React from 'react';
import { Link } from 'react-router-dom';
import { AppRoute } from '../types';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24 animate-fade-in">
      <Link to={AppRoute.HOME} className="text-primary flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-12 hover:-translate-x-1 transition-transform">
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        Voltar para o Início
      </Link>
      
      <h1 className="text-4xl md:text-5xl font-black mb-8 editorial-text text-black dark:text-white uppercase">
        Política de <span className="text-primary italic">Privacidade</span>
      </h1>
      
      <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed space-y-6 font-light">
        <p>
          A sua privacidade é de extrema importância para a Vittal Midia. Esta política explica como recolhemos, utilizamos e protegemos as suas informações pessoais.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">Recolha de Informações</h2>
          <p>Recolhemos informações quando interage connosco através do nosso website, formulários de contacto ou comunicação direta. Isso pode incluir o seu nome, e-mail e informações sobre o seu negócio.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">Utilização de Dados</h2>
          <p>Os seus dados são utilizados exclusivamente para:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Prestar os serviços de marketing solicitados.</li>
            <li>Melhorar a nossa comunicação e atendimento.</li>
            <li>Enviar informações relevantes sobre o mercado digital (apenas com o seu consentimento).</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">Segurança</h2>
          <p>Implementamos medidas de segurança técnicas e organizacionais para proteger os seus dados contra acesso não autorizado ou perda.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider">Os seus Direitos</h2>
          <p>Tem o direito de aceder, retificar ou solicitar a eliminação dos seus dados pessoais a qualquer momento. Para tal, basta contactar-nos através do e-mail oficial.</p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
