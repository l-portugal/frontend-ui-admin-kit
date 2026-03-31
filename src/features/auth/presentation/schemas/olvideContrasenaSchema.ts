import { z } from "zod";

export const olvideContrasenaSchema = z.object({
  email: z.string().min(1, "Email requerido").email("Email no válido"),
});

export type OlvideContrasenaFormValues = z.infer<typeof olvideContrasenaSchema>;
