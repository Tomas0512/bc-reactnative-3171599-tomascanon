// ============================================================
// NAVIGATION TYPES — src/navigation/types.ts
// ============================================================
// @qué: Define los tipos de parámetros para cada navigator
// @impacto: Autocompletado y verificación en compilación
// ============================================================

import type { EventStatus } from '../types';

export type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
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
    status: EventStatus;
  };
};
