// ============================================================
// NAVIGATION TYPES — src/navigation/types.ts
// ============================================================
// @qué: Define los tipos de parámetros para navegación
// @impacto: Autocompletado y verificación en compilación
// ============================================================

export type RootTabParamList = {
  Home: undefined;
  Saved: undefined;
};

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
    date: string;
    location: string;
    description: string;
    imageUri: string;
    status: string;
  };
};
