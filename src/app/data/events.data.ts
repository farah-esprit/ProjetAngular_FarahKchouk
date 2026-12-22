import { EventItem } from '../models/event.model';

export const EVENTS_DATA: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2026-11-15',
    place: 'Campus - Salle B204',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Découverte de TypeScript moderne : typage statique, interfaces, génériques et bonnes pratiques pour Angular.',
  },
  {
    id: 2,
    title: 'Conférence Angular 21 & Signals',
    category: 'Conférence',
    date: '2026-11-22',
    place: 'Amphithéâtre Turing',
    price: 12,
    imageUrl: 'assets/angular-conf.svg',
    description:
      'Tour d’horizon des nouveautés Angular 21 : architecture standalone, Signals, control flow natif et performances.',
  },
  {
    id: 3,
    title: 'Tournoi Inter-Écoles de Basket',
    category: 'Sport',
    date: '2026-11-29',
    place: 'Gymnase Universitaire',
    price: 5,
    imageUrl: 'assets/basket.svg',
    description:
      'Compétition amicale 3x3 ouverte à toutes les filières. Inscription par équipe ou en solo sur place.',
  },
  {
    id: 4,
    title: 'Atelier UI/UX & Accessibilité Web',
    category: 'Atelier',
    date: '2026-12-04',
    place: 'FabLab Innovation',
    price: 0,
    imageUrl: 'assets/design-ux.svg',
    description:
      'Apprenez à concevoir des interfaces responsives, contrastées et accessibles sur ordinateur comme sur mobile.',
  },
  {
    id: 5,
    title: 'Conférence Intelligence Artificielle Éthique',
    category: 'Conférence',
    date: '2026-12-10',
    place: 'Grand Auditorium',
    price: 15,
    imageUrl: 'assets/ia-conference.svg',
    description:
      'Table ronde avec des chercheurs et ingénieurs autour des enjeux éthiques, juridiques et écologiques de l’IA.',
  },
  {
    id: 6,
    title: 'Café Rencontre & Réseau Étudiant',
    category: 'Rencontre',
    date: '2026-12-14',
    place: 'Cafétéria Centrale',
    price: 0,
    imageUrl: 'assets/cafe-reseau.svg',
    description:
      'Moment convivial pour rencontrer les membres de l’association, échanger sur vos projets et trouver des binômes.',
  },
  {
    id: 7,
    title: 'Hackathon Campus 24h',
    category: 'Compétition',
    date: '2026-12-19',
    place: 'Espace Coworking',
    price: 10,
    imageUrl: 'assets/hackathon.svg',
    description:
      '24 heures pour imaginer et prototyper une application utile à la vie étudiante. Repas et mentorat inclus.',
  },
];
