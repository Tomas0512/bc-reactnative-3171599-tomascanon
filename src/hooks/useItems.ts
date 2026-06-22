// ============================================================
// HOOKS — useItems.ts
// ============================================================
// @qué: Hooks TanStack Query para CRUD de proveedores
// @impacto: Abstrae fetching, caché y mutations de la API
// ============================================================

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { CreateVendorPayload, Vendor } from '../types';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function mapPostToVendor(post: Post): Vendor {
  return {
    id: post.id,
    name: post.title,
    service: post.body,
  };
}

export const VENDORS_QUERY_KEY = ['vendors'] as const;

export function useVendors() {
  return useQuery<Vendor[]>({
    queryKey: VENDORS_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get<Post[]>('/posts?_limit=15');
      return data.map(mapPostToVendor);
    },
  });
}

export function useVendorById(id: string | number) {
  return useQuery<Vendor>({
    queryKey: [...VENDORS_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<Post>(`/posts/${id}`);
      return mapPostToVendor(data);
    },
    enabled: !!id,
  });
}

export function useCreateVendor() {
  const queryClient = useQueryClient();

  return useMutation<Vendor, Error, CreateVendorPayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<Vendor>('/posts', payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: VENDORS_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Failed to create vendor:', error.message);
    },
  });
}
