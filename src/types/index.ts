// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// Define la interfaz Event del dominio: Productora de Eventos
// @qué: Interfaz principal del dominio con los campos de un evento
// @impacto: Tipado fuerte en toda la app, evita errores en datos
// ============================================================

export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  imageUri: string;
  status: EventStatus;
  description: string;
}
