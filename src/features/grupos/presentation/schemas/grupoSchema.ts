import { z } from "zod";

export const altaGrupoSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  roles: z.array(z.string()),
});

export const editarGrupoSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  roles: z.array(z.string()),
});

export type AltaGrupoFormValues = z.infer<typeof altaGrupoSchema>;
export type EditarGrupoFormValues = z.infer<typeof editarGrupoSchema>;
