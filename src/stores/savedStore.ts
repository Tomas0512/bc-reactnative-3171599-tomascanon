// ============================================================
// STORE: savedStore — Zustand
// ============================================================
// @qué: Store global de eventos guardados/favoritos
// @impacto: Estado compartido entre tabs sin prop drilling
// ============================================================

import { create } from 'zustand';
import type { Event } from '../types';

interface SavedStore {
  items: Event[];
  addItem: (item: Event) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  isItemSaved: (id: string) => boolean;
}

export const useSavedStore = create<SavedStore>((set, get) => ({
  items: [],

  addItem: (item) => {
    const alreadySaved = get().items.some((i) => i.id === item.id);
    if (alreadySaved) return;
    set((state) => ({ items: [...state.items, item] }));
  },

  removeItem: (id) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
  },

  clearAll: () => {
    set({ items: [] });
  },

  isItemSaved: (id) => {
    return get().items.some((i) => i.id === id);
  },
}));
