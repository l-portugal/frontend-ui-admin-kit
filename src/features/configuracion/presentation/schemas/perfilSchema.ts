import { z } from "zod";

export const perfilSchema = z
  .object({
    usuario: z.string().optional(),
    nombre: z.string().min(1, "Nombre es requerido"),
    apellido: z.string(),
    email: z.string().email("Email inválido"),
    password: z.string().optional(),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.password) return true;
      return data.password.length >= 8;
    },
    { message: "La contraseña debe tener al menos 8 caracteres", path: ["password"] },
  )
  .refine(
    (data) => {
      if (!data.password) return true;
      return data.confirmPassword === data.password;
    },
    { message: "Las contraseñas no coinciden", path: ["confirmPassword"] },
  );

export type PerfilFormValues = z.infer<typeof perfilSchema>;
