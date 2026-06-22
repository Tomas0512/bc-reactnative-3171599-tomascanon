// ============================================================
// HOOKS — useItems.ts
// ============================================================
// @qué: Hooks TanStack Query para CRUD de proveedores
// @impacto: Abstrae fetching y mutations para formularios
// ============================================================

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiClient } from '../services/api';
import type { CreateVendorPayload, UpdateVendorPayload, Vendor } from '../types';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function mapPostToVendor(post: Post): Vendor {
  return { id: post.id, name: post.title, service: post.body };
}

export const VENDORS_QUERY_KEY = ['vendors'] as const;

export function useVendors() {
  return useQuery<Vendor[]>({
    queryKey: VENDORS_QUERY_KEY,
    queryFn: () =>
      apiClient.get<Post[]>('/posts?_limit=15').then(r => r.data.map(mapPostToVendor)),
  });
}

export function useVendorById(id: number | string) {
  return useQuery<Vendor>({
    queryKey: [...VENDORS_QUERY_KEY, id],
    queryFn: () =>
      apiClient.get<Post>(`/posts/${id}`).then(r => mapPostToVendor(r.data)),
    enabled: !!id,
  });
}

export function useCreateVendor() {
  const queryClient = useQueryClient();
  return useMutation<Vendor, Error, CreateVendorPayload>({
    mutationFn: (payload) =>
      apiClient.post<Vendor>('/posts', payload).then(r => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: VENDORS_QUERY_KEY });
    },
  });
}

export function useUpdateVendor() {
  const queryClient = useQueryClient();
  return useMutation<Vendor, Error, UpdateVendorPayload>({
    mutationFn: (payload) =>
      apiClient.put<Vendor>(`/posts/${payload.id}`, payload).then(r => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: VENDORS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...VENDORS_QUERY_KEY, variables.id] });
    },
  });
}
