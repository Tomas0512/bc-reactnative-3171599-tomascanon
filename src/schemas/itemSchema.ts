// ============================================================
// SCHEMA — itemSchema.ts
// ============================================================
// @qué: Schema Zod para validación del formulario de proveedor
// @impacto: Validación tipada en Create y Edit
// ============================================================

import { z } from 'zod';

export const vendorSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .max(80, 'Máx. 80 caracteres'),
  service: z
    .string()
    .max(500, 'Máx. 500 caracteres')
    .optional()
    .or(z.literal('')),
});

export type VendorFormData = z.infer<typeof vendorSchema>;
