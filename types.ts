
export enum AppRoute {
  HOME = '/',
  SERVICES = '/servicos',
  CONTACT = '/contacto',
  COOKIES = '/cookies',
  PRIVACY_POLICY = '/privacidade'
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  features: string[];
  isFeatured?: boolean;
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}
