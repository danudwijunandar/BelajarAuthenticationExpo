import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

// Mengekstrak tipe otomatis dari Zod untuk digunakan di Hook Form
export type LoginFormInputs = z.infer<typeof loginSchema>;