// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// @qué: Interfaces del dominio Productora de Eventos
// @impacto: Tipado para formularios y API
// ============================================================

export interface Vendor {
  id: number;
  name: string;
  service: string;
}

export interface CreateVendorPayload {
  name: string;
  service: string;
}

export interface UpdateVendorPayload {
  id: number;
  name: string;
  service: string;
}
