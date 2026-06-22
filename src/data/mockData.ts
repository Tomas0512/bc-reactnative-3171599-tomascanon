// ============================================================
// MOCK DATA — src/data/mockData.ts
// ============================================================
// Datos mock de eventos para el dominio Productora de Eventos
// @qué: Array de eventos de prueba para renderizar en HomeScreen
// @impacto: Permite visualizar la app sin depender de una API
// ============================================================

import { Event } from '../types';

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    name: 'Concierto Rock 2026',
    date: '2026-07-15',
    location: 'Estadio El Campín',
    imageUri: 'https://picsum.photos/seed/rock-concert/300/200',
    status: 'upcoming',
    description: 'Concierto masivo con bandas nacionales e internacionales.',
  },
  {
    id: '2',
    name: 'Feria Empresarial 2026',
    date: '2026-08-20',
    location: 'Centro de Convenciones',
    imageUri: 'https://picsum.photos/seed/business-fair/300/200',
    status: 'upcoming',
    description: 'Feria de negocios con expositores de todo el país.',
  },
  {
    id: '3',
    name: 'Boda Real Sánchez',
    date: '2026-06-10',
    location: 'Hacienda El Retiro',
    imageUri: 'https://picsum.photos/seed/wedding/300/200',
    status: 'completed',
    description: 'Boda de alta gama con 300 invitados.',
  },
  {
    id: '4',
    name: 'Lanzamiento Producto Tech',
    date: '2026-09-05',
    location: 'Museo de Arte Moderno',
    imageUri: 'https://picsum.photos/seed/tech-launch/300/200',
    status: 'upcoming',
    description: 'Evento de lanzamiento para una nueva línea tecnológica.',
  },
];
