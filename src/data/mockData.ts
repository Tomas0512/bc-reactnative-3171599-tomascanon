// ============================================================
// MOCK DATA — src/data/mockData.ts
// ============================================================
// @qué: Array de clientes de prueba para la FlatList
// @impacto: Permite visualizar la app sin depender de una API
// ============================================================

import { Client } from '../types';

export const CLIENTS: Client[] = [
  {
    id: '1',
    name: 'María García',
    email: 'maria.garcia@empresarial.com',
    phone: '3001112233',
    company: 'CorpBogotá SAS',
    eventType: 'Feria Empresarial',
  },
  {
    id: '2',
    name: 'Carlos Mendoza',
    email: 'carlos.mendoza@rockband.com',
    phone: '3102223344',
    company: 'RockBand Colombia',
    eventType: 'Concierto',
  },
  {
    id: '3',
    name: 'Ana Lucía Pérez',
    email: 'ana.perez@eventosmatrimonio.com',
    phone: '3203334455',
    company: 'Eventos Matrimonio SAS',
    eventType: 'Boda',
  },
  {
    id: '4',
    name: 'Jorge Ramírez',
    email: 'jorge.ramirez@techstartup.co',
    phone: '3004445566',
    company: 'TechStartup Colombia',
    eventType: 'Lanzamiento Producto',
  },
  {
    id: '5',
    name: 'Laura Torres',
    email: 'laura.torres@fundacion.org',
    phone: '3105556677',
    company: 'Fundación Crecer',
    eventType: 'Evento Benéfico',
  },
  {
    id: '6',
    name: 'Andrés Castro',
    email: 'andres.castro@musicfest.com',
    phone: '3206667788',
    company: 'MusicFest Producciones',
    eventType: 'Festival Musical',
  },
  {
    id: '7',
    name: 'Diana Rojas',
    email: 'diana.rojas@grupogourmet.com',
    phone: '3017778899',
    company: 'Grupo Gourmet',
    eventType: 'Evento Gastronómico',
  },
  {
    id: '8',
    name: 'Felipe Hernández',
    email: 'felipe.hernandez@deportes.co',
    phone: '3118889900',
    company: 'Deportes Colombia',
    eventType: 'Evento Deportivo',
  },
  {
    id: '9',
    name: 'Valentina Morales',
    email: 'valentina.morales@moda.com',
    phone: '3229990011',
    company: 'Moda Latina',
    eventType: 'Pasarela',
  },
  {
    id: '10',
    name: 'Santiago Pineda',
    email: 'santiago.pineda@tecnoferia.com',
    phone: '3000011223',
    company: 'TecnoFeria',
    eventType: 'Feria Tecnológica',
  },
];
