// ============================================================
// NAVIGATION TYPES — src/navigation/types.ts
// ============================================================
// @qué: Tipos de parámetros de navegación
// @impacto: Autocompletado en navigate y route params
// ============================================================

export type RootStackParamList = {
  Home: undefined;
  Detail: { id: string | number; name: string };
  Create: undefined;
};
