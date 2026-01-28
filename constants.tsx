
import React from 'react';
import { ServicePackage, Pillar } from './types';

export const COLORS = {
  primary: '#a00e24',
};

export const IMAGES = {
  hero: 'https://i.pinimg.com/736x/e6/f3/d1/e6f3d1682c29effdc93d12196508c61a.jpg',
  about: 'https://i.pinimg.com/736x/16/14/38/1614381f3f7464e7d7727e57da33a5b6.jpg',
  pillar1: 'https://www.genwords.com/wp-content/uploads/2018/09/marketing.jpg',
  pillar2: 'https://www.escolasprofissionais.com/wp-content/uploads/2020/06/marketing-600x690.jpg',
  pillar3: 'https://silvacmc.com/wp-content/uploads/2020/04/Digital-Marketing-PNG-HD.png',
  story1: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwg1clssu70r-dc1RkZec-thbUpS1-_e04dXw4S5HCaA43nMz-fqE_cYqBxQtgeH1OXoJpUp9isHdd3B01rOqcNjagUbEXHILdRkjbeOL6ZEjwb8bMEXPrgOMkWhDJ7MkHEfXty-_Lg-3ej0I_VxGKsw2o34gdZvSrkJ9Lu9zz5Y32YlTN3NihRhAJl6WUrukfVQ2z7EeJbUKkWLiUYJo26GbtEwOVK2dbqCgyq-Lc8N3XlEIrM6qHRAzuDGFXYZ0Y2BkMtuOyGZFO',
  story2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD38TDx5LhbSidScOhP_8fxfoTU5MjcqermAHc4FwEZRQCjIdV8SN-9efFRGuSd5DsSy7EnhuElNqR_WuMevoo-iwkeXeg_M9IXiHedyEuZYy-cP21KIEZAlh13937dD1m2EboCkLXcHD-MKnEI-dteIyCtAbVG6i33PnH8nsZtV_wzkd1sYCzKcCULYHh5G5RSYoBRREjveSEW_NUP_-EwhtVuJgW3REsa9pZryRgwXqrGtQ4XrkX0l76bzBi3x56Wv_MbomDw752L',
};

export const PACKAGES: ServicePackage[] = [
  {
    id: 'start',
    name: 'PACOTE START',
    price: 'Sob Consulta',
    features: [
      '8 posts + 8 stories / mês',
      'Planejamento de conteúdo',
      'Direção visual',
      'Organização do perfil',
      'Presença básica, feita do jeito certo',
    ],
  },
  {
    id: 'grow',
    name: 'PACOTE GROW',
    price: 'Sob Consulta',
    features: [
      '12 posts + 12 stories + 2 reels / mês',
      'Planejamento de conteúdo',
      'Direção visual',
      'Crescimento com estratégia e consistência',
      'Copyright simples',
      'Relatório simples de resultados mensais',
    ],
  },
  {
    id: 'convert',
    name: 'PACOTE CONVERT',
    price: 'Sob Consulta',
    features: [
      'Conteúdo pensado para vender',
      '16 posts + 16 stories + 4 reels / mês',
      'Planejamento de conteúdo',
      'Direção visual',
      'Organização do perfil',
      'Copyright simples',
      'Relatório simples de resultados mensais',
    ],
    isFeatured: true,
  },
];

export const PILLARS: Pillar[] = [
  {
    id: '1',
    title: 'Estratégia Clara',
    description: 'Marketing eficiente nasce da combinação entre objetivos comerciais e fundamentos sólidos. Antes de cada post, há um porquê.',
    imageUrl: IMAGES.pillar1,
  },
  {
    id: '2',
    title: 'Comunicação',
    description: 'Não criamos apenas conteúdos bonitos. Unimos estética e estratégia para gerar valor, desejo e decisão de compra.',
    imageUrl: IMAGES.pillar2,
  },
  {
    id: '3',
    title: 'Presença Constante',
    description: 'O crescimento real vem da constância. Transformamos redes sociais em canais consistentes de posicionamento e autoridade.',
    imageUrl: IMAGES.pillar3,
  },
];

export const LogoIcon = () => (
  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path
      clipRule="evenodd"
      d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z"
      fill="currentColor"
      fillRule="evenodd"
    ></path>
  </svg>
);
