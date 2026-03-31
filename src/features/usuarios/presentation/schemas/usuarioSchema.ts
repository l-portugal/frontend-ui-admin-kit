import { z } from "zod";

export const altaUsuarioSchema = z
  .object({
    usuario: z.string().min(3, "Usuario debe tener al menos 3 caracteres"),
    nombre: z.string().min(1, "Nombre es requerido"),
    apellido: z.string(),
    email: z.string().email("Email inválido"),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    confirmarPassword: z.string(),
    roles: z.array(z.string()),
    grupos: z.array(z.string()),
    estado: z.enum(["Activo", "Inactivo"]),
    enviarEmailBienvenida: z.boolean(),
  })
  .refine((data) => data.password === data.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"],
  })
  .refine((data) => data.roles.length > 0, {
    message: "Seleccioná al menos un rol",
    path: ["roles"],
  });

export const editarUsuarioSchema = z
  .object({
    usuario: z.string().min(3, "Usuario debe tener al menos 3 caracteres"),
    nombre: z.string().min(1, "Nombre es requerido"),
    apellido: z.string(),
    email: z.string().email("Email inválido"),
    cambiarPassword: z.boolean(),
    password: z.string(),
    confirmarPassword: z.string(),
    roles: z.array(z.string()),
    grupos: z.array(z.string()),
    estado: z.enum(["Activo", "Inactivo"]),
  })
  .refine(
    (data) => {
      if (!data.cambiarPassword) return true;
      return data.password.length >= 8;
    },
    { message: "La contraseña debe tener al menos 8 caracteres", path: ["password"] }
  )
  .refine(
    (data) => {
      if (!data.cambiarPassword) return true;
      return data.password === data.confirmarPassword;
    },
    { message: "Las contraseñas no coinciden", path: ["confirmarPassword"] }
  );

export type AltaUsuarioFormValues = z.infer<typeof altaUsuarioSchema>;
export type EditarUsuarioFormValues = z.infer<typeof editarUsuarioSchema>;
