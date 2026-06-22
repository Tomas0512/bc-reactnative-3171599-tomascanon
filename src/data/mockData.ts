// ============================================================
// MOCK DATA — src/data/mockData.ts
// ============================================================
// @qué: Datos de prueba de eventos para la navegación
// @impacto: Permite probar lista, detalle y favoritos sin API
// ============================================================

import type { Event } from '../types';

export const EVENTS: Event[] = [
  {
    id: '1',
    name: 'Concierto Rock 2026',
    date: '2026-07-15',
    location: 'Estadio El Campín',
    description: 'Concierto masivo con bandas nacionales e internacionales.',
    imageUri: 'https://picsum.photos/seed/rock-concert/300/200',
    status: 'upcoming',
  },
  {
    id: '2',
    name: 'Feria Empresarial 2026',
    date: '2026-08-20',
    location: 'Centro de Convenciones',
    description: 'Feria de negocios con expositores de todo el país.',
    imageUri: 'https://picsum.photos/seed/business-fair/300/200',
    status: 'upcoming',
  },
  {
    id: '3',
    name: 'Boda Real Sánchez',
    date: '2026-06-10',
    location: 'Hacienda El Retiro',
    description: 'Boda de alta gama con 300 invitados.',
    imageUri: 'https://picsum.photos/seed/wedding/300/200',
    status: 'completed',
  },
  {
    id: '4',
    name: 'Lanzamiento Producto Tech',
    date: '2026-09-05',
    location: 'Museo de Arte Moderno',
    description: 'Evento de lanzamiento para una nueva línea tecnológica.',
    imageUri: 'https://picsum.photos/seed/tech-launch/300/200',
    status: 'upcoming',
  },
  {
    id: '5',
    name: 'Festival Gastronómico',
    date: '2026-10-12',
    location: 'Parque de la 93',
    description: 'Festival con chefs internacionales y comida gourmet.',
    imageUri: 'https://picsum.photos/seed/gastro-fest/300/200',
    status: 'upcoming',
  },
  {
    id: '6',
    name: 'Evento Deportivo Anual',
    date: '2026-05-01',
    location: 'Coliseo El Salitre',
    description: 'Competencia deportiva con atletas de toda la región.',
    imageUri: 'https://picsum.photos/seed/sports-event/300/200',
    status: 'completed',
  },
  {
    id: '7',
    name: 'Pasarela Moda Otoño',
    date: '2026-11-20',
    location: 'Hotel Grand Haytt',
    description: 'Desfile de moda con diseñadores emergentes.',
    imageUri: 'https://picsum.photos/seed/fashion-runway/300/200',
    status: 'ongoing',
  },
  {
    id: '8',
    name: 'Gala Benéfica',
    date: '2026-12-01',
    location: 'Teatro Colón',
    description: 'Cena de gala para recaudar fondos para la niñez.',
    imageUri: 'https://picsum.photos/seed/charity-gala/300/200',
    status: 'upcoming',
  },
];

export const FAVORITES: Event[] = [
  EVENTS[0],
  EVENTS[2],
  EVENTS[4],
];
