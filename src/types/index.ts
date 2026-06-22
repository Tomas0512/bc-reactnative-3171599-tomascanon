// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// @qué: Define la interfaz Client del dominio Productora de Eventos
// @impacto: Tipado fuerte en toda la app, evita errores en datos
// ============================================================

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  eventType: string;
}
