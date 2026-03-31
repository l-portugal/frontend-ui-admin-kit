import { z } from "zod";

export const altaRolSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  descripcion: z.string().min(5, "La descripción debe tener al menos 5 caracteres"),
});

export const editarRolSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  descripcion: z.string().min(5, "La descripción debe tener al menos 5 caracteres"),
});

export type AltaRolFormValues = z.infer<typeof altaRolSchema>;
export type EditarRolFormValues = z.infer<typeof editarRolSchema>;
