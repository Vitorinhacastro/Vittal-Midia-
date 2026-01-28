
import React from 'react';

const Contact: React.FC = () => {
  const whatsappNumber = "351920035218";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de saber mais sobre os serviços da Vittal Midia.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const contacts = [
    {
      label: 'Instagram',
      value: '@vittalmidia',
      icon: 'photo_camera',
      link: 'https://instagram.com/vittalmidia',
    },
    {
      label: 'Website',
      value: 'www.vittalmidia.pt',
      icon: 'language',
      link: 'https://www.vittalmidia.pt',
    },
    {
      label: 'Email',
      value: 'vittalmidia@gmail.com',
      icon: 'mail',
      link: 'mailto:vittalmidia@gmail.com',
    },
    {
      label: 'WhatsApp',
      value: '+351 920 035 218',
      icon: 'chat_bubble',
      link: whatsappUrl,
    },
  ];

  return (
    <div className="flex flex-col items-center py-16 px-4 max-w-7xl mx-auto w-full">
      {/* Headline Section */}
      <div className="max-w-[960px] w-full text-center relative mb-4">
        <span className="script-accent text-primary/10 text-7xl md:text-9xl absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap select-none">
          Connect with us
        </span>
        <h1 className="text-primary tracking-tight text-[48px] md:text-[64px] font-black leading-tight pt-6 relative z-10 font-display uppercase">
          Contacto
        </h1>
      </div>

      <div className="max-w-[700px] w-full text-center mb-16">
        <p className="text-gray-500 dark:text-gray-400 text-lg font-light leading-relaxed px-4 font-body">
          Se você busca uma comunicação mais estratégica, profissional e voltada para resultados, a Vittal Midia pode te ajudar. 
          <br className="hidden md:block" />
          Entre em contacto e vamos construir juntos a presença da sua marca.
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="max-w-[960px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {contacts.map((contact, idx) => (
          <a
            key={idx}
            href={contact.link}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-4 rounded-xl border border-primary/10 bg-white dark:bg-background-dark/50 p-8 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
          >
            <div className="size-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">{contact.icon}</span>
            </div>
            <div className="text-center">
              <h2 className="text-black dark:text-white text-base font-bold font-display">{contact.label}</h2>
              <p className="text-primary text-sm font-body mt-1">{contact.value}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Action Panel */}
      <div className="max-w-[960px] w-full mt-24 px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 rounded-3xl bg-primary p-10 md:p-14 relative overflow-hidden shadow-2xl group">
          <span className="script-accent text-white/10 text-7xl absolute right-[-20px] bottom-[-10px] select-none rotate-[-12deg] pointer-events-none group-hover:rotate-0 transition-transform duration-700">
            Premium Aesthetic
          </span>
          <div className="flex flex-col gap-3 relative z-10 max-w-[500px]">
            <p className="text-white text-3xl md:text-4xl font-black leading-tight font-display">
              Pronta para transformar a sua marca?
            </p>
            <p className="text-white/80 text-lg font-light font-body">
              Estamos disponíveis para novas parcerias e projetos criativos que exijam excelência visual.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 flex min-w-[220px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-white text-primary text-sm font-bold uppercase tracking-widest hover:bg-white/90 transition-all shadow-lg active:scale-95"
          >
            Enviar Mensagem
          </a>
        </div>
      </div>

      {/* Decorative Visual Filler */}
      <div className="mt-32 opacity-20 pointer-events-none grayscale flex flex-col items-center">
        <div className="text-gray-400 font-script text-5xl mb-4">Vittal Midia</div>
        <div className="h-px w-48 bg-gray-300"></div>
      </div>
    </div>
  );
};

export default Contact;
