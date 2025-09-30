import type { HomeSection } from '../types/section';

export const HOME_SECTIONS: HomeSection[] = [
  {
    id: 'professional',
    title: 'Profesional',
    href: '/profesional',
    backgroundImage: '/src/assets/images/profesional.jpeg',
    backgroundPosition: 'center top',
    actionText: 'Ver perfil profesional →',
  },
  {
    id: 'personal',
    title: 'Personal',
    href: '/personal',
    backgroundImage: '/src/assets/images/Personal.jpg',
    backgroundPosition: 'center -20%',
    actionText: 'Ver perfil personal →',
  },
];
