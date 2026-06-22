// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// @qué: Define la interfaz Event del dominio Productora de Eventos
// @impacto: Tipado fuerte para eventos y store Zustand
// ============================================================

export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  imageUri: string;
  status: EventStatus;
}
