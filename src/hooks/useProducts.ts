import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosClient from '../service/api/axiosClient';

// --- Queries (READ) ---
export const useGetProducts = (limit: number = 15) => {
  return useQuery({
    queryKey: ['products', limit],
    queryFn: async () => {
      const response = await axiosClient.get(`/products?limit=${limit}`);
      return response.data.products;
    },
  });
};

export const useGetProductDetail = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const response = await axiosClient.get(`/products/${id}`);
      return response.data;
    },
    enabled: !!id, // Hanya fetch jika ID tersedia
  });
};

// --- Mutations (WRITE/UPDATE) ---
export const useUpdateProduct = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newTitle: string) => {
      // Menembak API Fake
      const response = await axiosClient.put(`/products/${id}`, { title: newTitle });
      return response.data;
    },
    // Parameter kedua adalah data (newTitle) yang dikirim oleh user
    onSuccess: (_, newTitle) => { 
      // PRO MODE: Optimistic Update Cache
      // Karena server tidak benar-benar menyimpan data, kita edit manual memori lokal HP.
      
      // 1. Ubah tulisan di halaman Detail saat ini
      queryClient.setQueryData(['product', id], (oldData: any) => {
        if (!oldData) return oldData;
        return { ...oldData, title: newTitle };
      });

      // 2. Ubah tulisan di daftar Master (Halaman Home / Index)
      // Perhatikan angka 15, ini harus sama dengan limit default yang Anda pakai di useGetProducts
      queryClient.setQueryData(['products', 15], (oldData: any) => {
        if (!oldData) return oldData;
        return oldData.map((item: any) => 
          item.id.toString() === id ? { ...item, title: newTitle } : item
        );
      });
    },
  });
};