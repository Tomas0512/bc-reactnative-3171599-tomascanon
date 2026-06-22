// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// @qué: Define la interfaz Vendor del dominio Productora de Eventos
// @impacto: Tipado para datos de proveedores desde API
// ============================================================

export interface Vendor {
  id: string | number;
  name: string;
  service: string;
  phone?: string;
  email?: string;
  price?: number;
}

export type CreateVendorPayload = Omit<Vendor, 'id'>;
